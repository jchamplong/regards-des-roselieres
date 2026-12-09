// User-installed maps are stored separately from app-shell and place data.
const offlineCacheName = 'reed-department-maps-v1';
const offlineMaps = new Map();
let mapDownloadProgress = null;
const offlineMapUrl = id => new URL('./packs/maps/'+id+'.json',location.href).href;
const offlineMapsReady = restoreOfflineMaps();

function isRasterMap(map){
  return map?.format==='ign-wmts'||map?.format==='swisstopo-wmts';
}

function rasterName(map){
  return map?.format==='swisstopo-wmts'?'swisstopo':'Plan IGN';
}

function validOfflineDescriptor(map){
  return map && Number.isInteger(map.version) && map.version>0
    && (isRasterMap(map) ? validMapBounds(map.bounds)
      && Array.isArray(map.centers) && map.centers.length>0 && map.centers.length<=30
      && map.centers.every(validMapCenter) : Number.isInteger(map.bytes) && map.bytes>0);
}

function readOfflineMap(payload,id){
  if(payload?.schema===2 && payload.id===id && /^(?:\d{2,3}|CH-[A-Z]{2})$/.test(id)
    && typeof payload.department==='string' && Number.isInteger(payload.version) && payload.version>0
    && validMapBounds(payload.bounds) && /^[0-9a-f-]{36}$/.test(payload.installation)
    && Number.isInteger(payload.bytes) && payload.bytes>0
    && Number.isInteger(payload.tileCount) && payload.tileCount>0)return payload;
  const features=payload?.features;
  if(payload?.schema!==1||payload.id!==id||!/^(?:\d{2,3}|CH-[A-Z]{2})$/.test(id)
    ||typeof payload.department!=='string'||!Number.isInteger(payload.version)||payload.version<1
    ||features?.type!=='FeatureCollection'||!Array.isArray(features.features)||!features.features.length
    ||!features.features.every(f=>f?.type==='Feature' && ['department','commune','water'].includes(f.properties?.kind)
      && typeof f.properties.name==='string' && ['Polygon','MultiPolygon'].includes(f.geometry?.type)
      && Array.isArray(f.geometry.coordinates)))throw Error('Carte invalide');
  return payload;
}

async function restoreOfflineMaps(){
  try{
    const cache=await caches.open(offlineCacheName);
    await Promise.allSettled((await cache.keys()).map(async request=>{
      const id=new URL(request.url).pathname.match(/\/packs\/maps\/(\d{2,3}|CH-[A-Z]{2})\.json$/)?.[1];
      if(!id)return;
      const response=await cache.match(request);
      const map=readOfflineMap(await response.json(),id);
      if(map.schema===2 && !await caches.has(ignCacheName(map)))return;
      offlineMaps.set(id,map);
    }));
  }catch{
    // Storage may be disabled in some browsers.
  }
}

async function downloadOfflineMap(pack){
  const descriptor=pack?.offlineMap;
  if(!validOfflineDescriptor(descriptor))throw Error('Carte indisponible');
  if(isRasterMap(descriptor))return downloadRasterMap(pack);
  const url=offlineMapUrl(pack.id);
  const response=await fetch(url+'?v='+descriptor.version,{cache:'no-store'});
  if(!response.ok)throw Error('Téléchargement impossible');
  const bytes=await response.arrayBuffer();
  if(bytes.byteLength!==descriptor.bytes)throw Error('Téléchargement incomplet');
  const map=readOfflineMap(JSON.parse(new TextDecoder().decode(bytes)),pack.id);
  if(map.version!==descriptor.version||map.department!==pack.department)throw Error('Version de carte inattendue');
  const cache=await caches.open(offlineCacheName);
  await cache.put(url,new Response(bytes,{headers:{'Content-Type':'application/json'}}));
  offlineMaps.set(pack.id,map);
}

async function changeOfflineMap(id,download){
  if(packBusy)return;
  if(!download){
    const installed=offlineMaps.get(id);
    if(!installed||!confirm('Retirer la carte hors ligne du pack '+installed.department+' ? Les fiches de lieux et tes données personnelles resteront disponibles.'))return;
  }
  packBusy=true;
  renderPacks(download?'Téléchargement de la carte…':'Retrait de la carte…');
  let message;
  try{
    if(download){
      await downloadOfflineMap(packCatalog.find(pack=>pack.id===id));
      message=mapDownloadResult(id);
    }else{
      const cache=await caches.open(offlineCacheName);
      await cache.delete(offlineMapUrl(id));
      const installed=offlineMaps.get(id);
      offlineMaps.delete(id);
      if(installed?.schema===2)await caches.delete(ignCacheName(installed));
      message='Carte retirée.';
    }
  }catch(error){
    message=download?mapDownloadError(error):'Retrait de la carte impossible.';
  }finally{
    packBusy=false;
    renderPacks(message);
  }
}

const mapSizeLabel = bytes => (bytes/1048576).toLocaleString('fr',{
  minimumFractionDigits:1, maximumFractionDigits:1
})+' Mio';

function downloadProgressLabel({completed,total,bytes,phase}){
  const percent=total ? Math.floor(completed*100/total) : 0;
  return phase+' · '+percent+' % · '+completed.toLocaleString('fr')
    +' / '+total.toLocaleString('fr')+' tuiles traitées · '+mapSizeLabel(bytes)+' reçus';
}

function renderMapDownloadProgress(id){
  const progress=mapDownloadProgress;
  if(progress?.id!==id)return '';
  return `<div id="mapDownload${id}" class="pack-progress">
    <progress aria-label="Progression du téléchargement de la carte" max="${progress.total}"
      value="${progress.completed}"></progress>
    <p>${downloadProgressLabel(progress)}</p></div>`;
}

function refreshMapDownloadProgress(){
  const progress=mapDownloadProgress;
  const container=document.getElementById('mapDownload'+progress.id);
  if(!container)return;
  container.querySelector('progress').value=progress.completed;
  container.querySelector('p').textContent=downloadProgressLabel(progress);
}

function offlinePackControls(pack,canInstallPack,available){
  const map=offlineMaps.get(pack.id);
  const descriptor=available?pack.offlineMap:null;
  if(!map&&!descriptor)return {panel:'',include:''};
  const disabled=packBusy?'disabled':'';
  const canDownload=descriptor&&(!map||descriptor.version>map.version);
  const size=isRasterMap(descriptor)
    ? rasterTiles(descriptor).length.toLocaleString('fr')+' tuiles'
    : descriptor?(descriptor.bytes/1024).toLocaleString('fr',{maximumFractionDigits:0})+' Ko':'';
  const installedSize=map?.schema===2?mapSizeLabel(map.bytes):'';
  const status=map?(canDownload?'Mise à jour disponible':'Installée · v'+map.version):'À télécharger';
  return {
    include:canInstallPack&&canDownload?`<label class="pack-include">
      <input id="includeMap${pack.id}" type="checkbox" ${disabled}> Inclure la carte avec les fiches
      </label>`:'',
    panel:`<section class="pack-part">
      <div class="pack-part-heading"><h4>Carte hors ligne</h4>
        <span class="pack-state ${map&&!canDownload?'is-installed':''}">${status}</span></div>
      <p class="pack-meta">${map?.schema===1&&!descriptor?'Fond de repérage':rasterName(descriptor||map)}${installedSize?' · '+installedSize:''}
        ${canDownload&&size?' · '+size+' à télécharger':''}</p>
      ${renderMapDownloadProgress(pack.id)}
      ${mapDownloadProgress?.id===pack.id?`<p class="pack-meta">Garde l’application ouverte pendant le téléchargement.</p>`:''}
      <div class="pack-actions">
        ${canDownload?`<button ${map?'':'class="primary"'} ${disabled} onclick="changeOfflineMap('${pack.id}',true)">${map?'Mettre à jour la carte':'Télécharger la carte'}</button>`:''}
        ${map?`<button class="pack-remove" ${disabled} onclick="changeOfflineMap('${pack.id}',false)">Retirer la carte</button>`:''}
      </div>
    </section>`
  };
}

function offlineMapOptions(){
  return [...offlineMaps.values()].map(map=>
    `<option data-offline-map value="offline-${map.id}">Hors ligne · ${esc(map.department)}</option>`
  ).join('');
}

function refreshOfflineMapOptions(){
  const select=document.getElementById('baseMap');
  if(!select)return;
  select.querySelectorAll('option[data-offline-map]').forEach(option=>option.remove());
  select.insertAdjacentHTML('beforeend',offlineMapOptions());
  if(![...select.options].some(option=>option.value===baseChoice)){
    changeBase('osm');
  }else{
    select.value=baseChoice;
    if(!navigator.onLine||baseChoice.startsWith('offline-'))installBase();
  }
}

function offlineLayer(map){
  if(map.schema===2)return rasterOfflineLayer(map);
  return L.geoJSON(map.features,{
    attribution:'IGN / ADMIN EXPRESS COG 2018 · INSEE · Natural Earth',
    style:feature=>{
      switch(feature.properties.kind){
        case 'department': return {color:'#39594a',weight:2,fillColor:'#e7eee2',fillOpacity:0.9};
        case 'water': return {color:'#5082a1',weight:1,fillColor:'#a9d2e7',fillOpacity:0.95};
        default: return {color:'#809582',weight:1,fillOpacity:0.12};
      }
    },
    onEachFeature:(feature,layer)=>layer.bindTooltip(()=>document.createTextNode(feature.properties.name))
  });
}

// IGN authorizes offline reuse of Plan IGN. Only an explicit download requests tiles.
const ignLayers = {
  plan:['GEOGRAPHICALGRIDSYSTEMS.PLANIGNV2','normal'],
  relief:['ELEVATION.ELEVATIONGRIDCOVERAGE.SHADOW','estompage_grayscale']
};

function validMapCenter(point){
  return Array.isArray(point)&&point.length===2&&Number.isFinite(point[0])&&Math.abs(point[0])<85
    &&Number.isFinite(point[1])&&Math.abs(point[1])<180;
}

function validMapBounds(box){
  return Array.isArray(box)&&box.length===4
    &&validMapCenter([box[1],box[0]])&&validMapCenter([box[3],box[2]])
    &&box[2]>box[0]&&box[2]-box[0]<5&&box[3]>box[1]&&box[3]-box[1]<5;
}

function rasterTiles({bounds,centers,format}){
  const tiles=new Map();
  function addBox([west,south,east,north],zoom){
    const scale=2**zoom;
    const column=lon=>Math.floor((lon+180)/360*scale);
    const row=lat=>Math.floor((1-Math.asinh(Math.tan(lat*Math.PI/180))/Math.PI)/2*scale);
    for(let x=column(west);x<=column(east);x++){
      for(let y=row(north);y<=row(south);y++){
        for(const kind of zoom<=13&&format!=='swisstopo-wmts'?['plan','relief']:['plan']){
          tiles.set(kind+'/'+zoom+'/'+x+'/'+y,{kind,z:zoom,x,y});
        }
      }
    }
  }
  for(let z=7;z<=11;z++)addBox(bounds,z);
  for(const [lat,lon] of centers){
    for(let z=12;z<=16;z++){
      const radius=z<=14?3:1.5;
      const dy=radius/111;
      const dx=dy/Math.cos(lat*Math.PI/180);
      addBox([lon-dx,lat-dy,lon+dx,lat+dy],z);
    }
  }
  return [...tiles.values()];
}

function rasterTileUrl(format,kind,z,x,y){
  if(format==='swisstopo-wmts'){
    return 'https://wmts.geo.admin.ch/1.0.0/ch.swisstopo.pixelkarte-farbe/default/current/3857/'+z+'/'+x+'/'+y+'.jpeg';
  }
  const [layer,style]=ignLayers[kind];
  return 'https://data.geopf.fr/wmts?SERVICE=WMTS&VERSION=1.0.0&REQUEST=GetTile'
    +'&LAYER='+layer+'&STYLE='+style+'&FORMAT=image%2Fpng&TILEMATRIXSET=PM'
    +'&TILEMATRIX='+z+'&TILECOL='+x+'&TILEROW='+y;
}

function ignCacheName(map){
  return 'reed-ign-'+map.id+'-'+map.installation;
}

function mapDownloadResult(id){
  const map=offlineMaps.get(id);
  const notices=['Carte disponible hors connexion.'];
  if(map?.missingPlanCount)notices.push('Certaines zones utilisent un zoom moins détaillé.');
  if(map?.reliefCount===0)notices.push('Relief indisponible.');
  return notices.join(' ');
}

function mapDownloadError(error){
  if(error?.name==='QuotaExceededError')return 'Téléchargement interrompu : espace de stockage insuffisant.';
  if(error?.name==='RasterDownloadError')return error.message;
  return 'Impossible d’enregistrer la carte hors ligne.';
}

async function fetchRasterTile(url,kind,provider){
  const maxAttempts=kind==='plan'?3:1;
  for(let attempt=1;attempt<=maxAttempts;attempt++){
    try{
      const response=await fetch(url,{cache:'no-store',signal:AbortSignal.timeout(20000)});
      if(response.status===404||response.status===204)return null;
      if(response.ok&&/^image\//i.test(response.headers.get('Content-Type')||'')){
        const blob=await response.blob();
        if(blob.size)return blob;
      }
      const error=new Error(response.ok?'Réponse non cartographique de '+provider+'.':provider+' a répondu HTTP '+response.status+'.');
      error.name='RasterDownloadError';
      if(response.status!==429&&response.status<500)throw error;
      if(attempt===maxAttempts)throw error;
    }catch(error){
      if(error.name==='RasterDownloadError')throw error;
      if(attempt===maxAttempts){
        const unavailable=new Error('Le navigateur n’a pas reçu les tuiles de '+provider+' après plusieurs tentatives.');
        unavailable.name='RasterDownloadError';
        throw unavailable;
      }
    }
    await new Promise(resolve=>setTimeout(resolve,300*attempt));
  }
}

async function downloadRasterMap(pack){
  const {version,bounds,centers,format}=pack.offlineMap;
  const {id,department}=pack;
  const map={schema:2,id,department,version,bounds,format,installation:crypto.randomUUID(),bytes:0,tileCount:0};
  const previous=offlineMaps.get(id);
  const tiles=rasterTiles({bounds,centers,format});
  const provider=rasterName(map);
  if(tiles.length>2200)throw Error('Emprise trop grande');
  const cache=await caches.open(ignCacheName(map));
  let next=0;
  const progress={id,total:tiles.length,completed:0,bytes:0,phase:'Téléchargement '+provider};
  mapDownloadProgress=progress;
  renderPacks('Téléchargement de la carte…');
  let failure;
  const missingPlan=[];
  let planCount=0;
  let reliefCount=0;
  async function worker(){
    while(!failure&&next<tiles.length){
      const {kind,z,x,y}=tiles[next++];
      const url=rasterTileUrl(format,kind,z,x,y);
      try{
        const blob=await fetchRasterTile(url,kind,provider);
        if(!blob){
          if(kind==='plan')missingPlan.push({z,x,y});
          continue;
        }
        await cache.put(url,new Response(blob,{headers:{'Content-Type':blob.type||'image/png'}}));
        map.bytes+=blob.size;
        map.tileCount++;
        if(kind==='plan')planCount++;
        else reliefCount++;
      }catch(error){
        if(kind==='plan'||error.name==='QuotaExceededError')failure=error;
      }finally{
        progress.completed++;
        progress.bytes=map.bytes;
        if(progress.completed===progress.total||progress.completed%6===0){
          refreshMapDownloadProgress();
        }
      }
    }
  }
  try{
    await Promise.all(Array.from({length:6},worker));
    if(failure)throw failure;
    for(const {z,x,y} of missingPlan){
      let covered=false;
      for(let level=z-1;level>=7&&!covered;level--){
        const scale=2**(z-level);
        covered=Boolean(await cache.match(rasterTileUrl(format,'plan',level,Math.floor(x/scale),Math.floor(y/scale))));
      }
      if(!covered){
        const error=new Error(provider+' ne fournit pas de fond pour une partie de la zone.');
        error.name='RasterDownloadError';
        throw error;
      }
    }
    if(!planCount)throw Error('Carte IGN incomplète');
    map.missingPlanCount=missingPlan.length;
    progress.phase='Enregistrement de la carte';
    refreshMapDownloadProgress();
    if(format!=='swisstopo-wmts')map.reliefCount=reliefCount;
    const registry=await caches.open(offlineCacheName);
    await registry.put(offlineMapUrl(id),new Response(JSON.stringify(map),{
      headers:{'Content-Type':'application/json'}
    }));
    offlineMaps.set(id,map);
  }catch(error){
    await caches.delete(ignCacheName(map)).catch(()=>{});
    throw error;
  }finally{
    mapDownloadProgress=null;
  }
  if(previous?.schema===2)await caches.delete(ignCacheName(previous)).catch(()=>{});
}

async function drawCachedRasterTile(context,cache,format,kind,{z,x,y}){
  const start=kind==='relief'?Math.min(z,13):z;
  for(let level=start;level>=7;level--){
    const scale=2**(z-level);
    const response=await cache.match(rasterTileUrl(format,kind,level,Math.floor(x/scale),Math.floor(y/scale)));
    if(!response)continue;
    const bitmap=await createImageBitmap(await response.blob());
    try{
      const width=bitmap.width/scale,height=bitmap.height/scale;
      context.drawImage(bitmap,(x%scale)*width,(y%scale)*height,width,height,0,0,256,256);
      return true;
    }finally{bitmap.close()}
  }
  return false;
}

function rasterOfflineLayer(map){
  const [west,south,east,north]=map.bounds;
  const bounds=L.latLngBounds([south,west],[north,east]);
  const cache=caches.open(ignCacheName(map));
  const grid=L.gridLayer({
    bounds,noWrap:true,minNativeZoom:7,maxNativeZoom:16,
    attribution:map.format==='swisstopo-wmts'?'© swisstopo':'© IGN · Plan IGN et ombrage du relief'
  });
  grid.createTile=(coords,done)=>{
    const canvas=document.createElement('canvas');
    canvas.width=canvas.height=256;
    const context=canvas.getContext('2d');
    cache.then(async storage=>{
      const drawn=await drawCachedRasterTile(context,storage,map.format,'plan',coords);
      if(drawn&&map.format!=='swisstopo-wmts'){
        context.globalCompositeOperation='multiply';
        context.globalAlpha=0.28;
        await drawCachedRasterTile(context,storage,map.format,'relief',coords);
      }
    }).then(()=>done(null,canvas),error=>done(error,canvas));
    return canvas;
  };
  grid.getBounds=()=>bounds;
  return grid;
}

function offlineMapLabel(map){
  return (map.schema===2?(rasterName(map)+(map.reliefCount?' et relief':'')+' hors ligne'):'Carte de repérage hors ligne')+' · '+map.department;
}

if(typeof L!=='undefined'){
  L.Marker.prototype.options.icon=L.icon({iconUrl:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABkAAAApCAYAAADAk4LOAAAFgUlEQVR4Aa1XA5BjWRTN2oW17d3YaZtr2962HUzbDNpjszW24mRt28p47v7zq/bXZtrp/lWnXr337j3nPCe85NcypgSFdugCpW5YoDAMRaIMqRi6aKq5E3YqDQO3qAwjVWrD8Ncq/RBpykd8oZUb/kaJutow8r1aP9II0WmLKLIsJyv1w/kqw9Ch2MYdB++12Onxee/QMwvf4/Dk/Lfp/i4nxTXtOoQ4pW5Aj7wpici1A9erdAN2OH64x8OSP9j3Ft3b7aWkTg/Fm91siTra0f9on5sQr9INejH6CUUUpavjFNq1B+Oadhxmnfa8RfEmN8VNAsQhPqF55xHkMzz3jSmChWU6f7/XZKNH+9+hBLOHYozuKQPxyMPUKkrX/K0uWnfFaJGS1QPRtZsOPtr3NsW0uyh6NNCOkU3Yz+bXbT3I8G3xE5EXLXtCXbbqwCO9zPQYPRTZ5vIDXD7U+w7rFDEoUUf7ibHIR4y6bLVPXrz8JVZEql13trxwue/uDivd3fkWRbS6/IA2bID4uk0UpF1N8qLlbBlXs4Ee7HLTfV1j54APvODnSfOWBqtKVvjgLKzF5YdEk5ewRkGlK0i33Eofffc7HT56jD7/6U+qH3Cx7SBLNntH5YIPvODnyfIXZYRVDPqgHtLs5ABHD3YzLuespb7t79FY34DjMwrVrcTuwlT55YMPvOBnRrJ4VXTdNnYug5ucHLBjEpt30701A3Ts+HEa73u6dT3FNWwflY86eMHPk+Yu+i6pzUpRrW7SNDg5JHR4KapmM5Wv2E8Tfcb1HoqqHMHU+uWDD7zg54mz5/2BSnizi9T1Dg4QQXLToGNCkb6tb1NU+QAlGr1++eADrzhn/u8Q2YZhQVlZ5+CAOtqfbhmaUCS1ezNFVm2imDbPmPng5wmz+gwh+oHDce0eUtQ6OGDIyR0uUhUsoO3vfDmmgOezH0mZN59x7MBi++WDL1g/eEiU3avlidO671bkLfwbw5XV2P8Pzo0ydy4t2/0eu33xYSOMOD8hTf4CrBtGMSoXfPLchX+J0ruSePw3LZeK0juPJbYzrhkH0io7B3k164hiGvawhOKMLkrQLyVpZg8rHFW7E2uHOL888IBPlNZ1FPzstSJM694fWr6RwpvcJK60+0HCILTBzZLFNdtAzJaohze60T8qBzyh5ZuOg5e7uwQppofEmf2++DYvmySqGBuKaicF1blQjhuHdvCIMvp8whTTfZzI7RldpwtSzL+F1+wkdZ2TBOW2gIF88PBTzD/gpeREAMEbxnJcaJHNHrpzji0gQCS6hdkEeYt9DF/2qPcEC8RM28Hwmr3sdNyht00byAut2k3gufWNtgtOEOFGUwcXWNDbdNbpgBGxEvKkOQsxivJx33iow0Vw5S6SVTrpVq11ysA2Rp7gTfPfktc6zhtXBBC+adRLshf6sG2RfHPZ5EAc4sVZ83yCN00Fk/4kggu40ZTvIEm5g24qtU4KjBrx/BTTH8ifVASAG7gKrnWxJDcU7x8X6Ecczhm3o6YicvsLXWfh3Ch1W0k8x0nXF+0fFxgt4phz8QvypiwCCFKMqXCnqXExjq10beH+UUA7+nG6mdG/Pu0f3LgFcGrl2s0kNNjpmoJ9o4B29CMO8dMT4Q5ox8uitF6fqsrJOr8qnwNbRzv6hSnG5wP+64C7h9lp30hKNtKdWjtdkbuPA19nJ7Tz3zR/ibgARbhb4AlhavcBebmTHcFl2fvYEnW0ox9xMxKBS8btJ+KiEbq9zA4RthQXDhPa0T9TEe69gWupwc6uBUphquXgf+/FrIjweHQS4/pduMe5ERUMHUd9xv8ZR98CxkS4F2n3EUrUZ10EYNw7BWm9x1GiPssi3GgiGRDKWRYZfXlON+dfNbM+GgIwYdwAAAAASUVORK5CYII=",iconRetinaUrl:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAABSCAMAAAAhFXfZAAAC91BMVEVMaXEzeak2f7I4g7g3g7cua5gzeKg8hJo3grY4g7c3grU0gLI2frE0daAubJc2gbQwd6QzeKk2gLMtd5sxdKIua5g1frA2f7IydaM0e6w2fq41fK01eqo3grgubJgta5cxdKI1f7AydaQydaMxc6EubJgvbJkwcZ4ubZkwcJwubZgubJcydqUydKIxapgubJctbJcubZcubJcvbJYubJcvbZkubJctbJctbZcubJg2f7AubJcrbZcubJcubJcua5g3grY0fq8ubJcubJdEkdEwhsw6i88vhswuhcsuhMtBjMgthMsrg8srgss6is8qgcs8i9A9iMYtg8spgcoogMo7hcMngMonf8olfso4gr8kfck5iM8jfMk4iM8he8k1fro7itAgesk2hs8eecgzfLcofssdeMg0hc4cd8g2hcsxeLQbdsgZdcgxeLImfcszhM0vda4xgckzhM4xg84wf8Yxgs4udKsvfcQucqhUndROmdM1fK0wcZ8vb5w0eqpQm9MzeKhXoNVcpdYydKNWn9VZotVKltJFjsIwcJ1Rms9OlslLmtH///8+kc9epdYzd6dbo9VHkMM2f7FHmNBClM8ydqVcpNY9hro3gLM9hLczealQmcw3fa46f7A8gLMxc6I3eagyc6FIldJMl9JSnNRSntNNl9JPnNJFi75UnM9ZodVKksg8kM45jc09e6ZHltFBk883gbRBh7pDk9EwcaBzn784g7dKkcY2i81Om9M7j85Llc81is09g7Q4grY/j9A0eqxKmdFFltBEjcXf6fFImdBCiLxJl9FGlNFBi78yiMxVndEvbpo6js74+vx+psPP3+o/ks5HkcpGmNCjwdZCkNDM3ehYoNJEls+lxNkxh8xHks0+jdC1zd5Lg6r+/v/H2ufz9/o3jM3t8/edvdM/k89Th61OiLBSjbZklbaTt9BfptdjmL1AicBHj8hGk9FAgK1dkLNTjLRekrdClc/k7fM0icy0y9tgp9c4jc2NtM9Dlc8zicxeXZn3AAAAQ3RSTlMAHDdTb4yPA+LtnEQmC4L2EmHqB7XA0d0sr478x4/Yd5i1zOfyPkf1sLVq4Nh3FvjxopQ2/STNuFzUwFIwxKaejILpIBEV9wAABhVJREFUeF6s1NdyFEcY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",shadowUrl:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACkAAAApCAQAAAACach9AAACMUlEQVR4Ae3ShY7jQBAE0Aoz/f9/HTMzhg1zrdKUrJbdx+Kd2nD8VNudfsL/Th///dyQN2TH6f3y/BGpC379rV+S+qqetBOxImNQXL8JCAr2V4iMQXHGNJxeCfZXhSRBcQMfvkOWUdtfzlLgAENmZDcmo2TVmt8OSM2eXxBp3DjHSMFutqS7SbmemzBiR+xpKCNUIRkdkkYxhAkyGoBvyQFEJEefwSmmvBfJuJ6aKqKWnAkvGZOaZXTUgFqYULWNSHUckZuR1HIIimUExutRxwzOLROIG4vKmCKQt364mIlhSyzAf1m9lHZHJZrlAOMMztRRiKimp/rpdJDc9Awry5xTZCte7FHtuS8wJgeYGrex28xNTd086Dik7vUMscQOa8y4DoGtCCSkAKlNwpgNtphjrC6MIHUkR6YWxxs6Sc5xqn222mmCRFzIt8lEdKx+ikCtg91qS2WpwVfBelJCiQJwvzixfI9cxZQWgiSJelKnwBElKYtDOb2MFbhmUigbReQBV0Cg4+qMXSxXSyGUn4UbF8l+7qdSGnTC0XLCmahIgUHLhLOhpVCtw4CzYXvLQWQbJNmxoCsOKAxSgBJno75avolkRw8iIAFcsdc02e9iyCd8tHwmeSSoKTowIgvscSGZUOA7PuCN5b2BX9mQM7S0wYhMNU74zgsPBj3HU7wguAfnxxjFQGBE6pwN+GjME9zHY7zGp8wVxMShYX9NXvEWD3HbwJf4giO4CFIQxXScH1/TM+04kkBiAAAAAElFTkSuQmCC",iconSize:[25,41],iconAnchor:[12,41],popupAnchor:[1,-34],tooltipAnchor:[16,-28],shadowSize:[41,41]});
}
