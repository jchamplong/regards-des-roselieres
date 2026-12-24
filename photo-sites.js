(() => {
'use strict';
const stockholmSites = {
  "stockholm-isbladskarret": {
    "name": "Isbladskärret — Kärleksstigen",
    "coordinates": [
      59.323861,
      18.143706
    ],
    "access": "Longer les côtés sud et ouest par Kärleksstigen. Le repère Naturkartan indique le secteur de promenade. Depuis Odenplan, bus 67 jusqu’à Thielska Galleriet (départ du circuit ornithologique de 3 km). Alternative : bateau SL 80 jusqu’à Blockhusudden, près de Stora Sjötullen ; vérifier que la course dessert cet arrêt.",
    "rules": "Observer depuis le sentier et le ponton.",
    "notes": "Pour la photo, attendre les hérons en quête de nourriture depuis la berge publique. En hiver, si le marais est gelé, prolonger vers Blockhusudden et Stora Sjötullen, points de vue publics sur le littoral. Préférer les heures 10 h–13 h 30 en décembre, adapter l’orientation aux reflets et au vent.",
    "sources": [
      [
        "https://www.naturkartan.se/sv/stockholms-lan/gron-malpunkt-isbladskarret-karleksstigen",
        "Parc national urbain — accès et oiseaux"
      ],
      [
        "https://www.royalpalaces.se/english/articles-movies-360/royal-parks/2025-09-26-bird-life-at-isbladskarret.html",
        "Parcs royaux — circuit des oiseaux et accès"
      ],
      [
        "https://www.thielskagalleriet.se/en/visit-us/getting-to-thiel-gallery/",
        "Thiel Gallery — transports publics"
      ],
      [
        "https://mapcarta.com/17788296",
        "Repère du cap"
      ]
    ],
    "points": [
      {
        "name": "Kärleksstigen · côté sud-ouest",
        "bearing": 45,
        "coordinates": [
          59.323861,
          18.143706
        ],
        "subject": "Hérons et reflets du marais depuis le sentier public."
      },
      {
        "name": "Blockhusudden · secteur Stora Sjötullen",
        "bearing": null,
        "coordinates": [
          59.32146,
          18.15167
        ],
        "subject": "Oiseaux d’eau et chenal depuis le littoral public ; repère du cap, choisir le bord accessible."
      }
    ]
  },
  "stockholm-rastasjon": {
    "name": "Råstasjön — Solna",
    "coordinates": [
      59.371434,
      17.985973
    ],
    "access": "À pied depuis Arenastaden ou depuis Lötsjön par les chemins publics. Le repère situe le lac, à observer depuis le chemin de rive. Depuis Stockholm City, train de banlieue jusqu’à Solna station, puis environ 800 m (10–12 min) par Dalvägen vers la rive est. Tour du lac environ 2 km, avec prolongement vers Lötsjön (environ 5 km pour les deux lacs).",
    "rules": "Respecter la signalisation de la réserve et laisser les oiseaux tranquilles.",
    "notes": "Chercher un fond dégagé et se placer à hauteur d’eau là où le chemin le permet. En hiver, chercher les ouvertures dans la glace, notamment vers le sud-ouest (hérons) et l’est. La rive nord a accueilli le Râle d’eau historiquement ; ne pas pénétrer dans les roseaux. Choisir la rive sud pour un éclairage frontal si le soleil est visible. Photographier depuis les sentiers ; aucune présence actuelle garantie.",
    "sources": [
      [
        "https://www.lansstyrelsen.se/stockholm/besoksmal/naturreservat/rastasjon.html",
        "Länsstyrelsen — réserve et oiseaux"
      ],
      [
        "https://www.rotter.se/premium/svenska-ortnamn?orderby=forsamling&ordering=ASC&start=265300",
        "Rötter — repère du lac"
      ],
      [
        "https://jokhemsida.se/?page_id=10",
        "Club ornithologique — accès à pied depuis Solna"
      ],
      [
        "https://cdn.birdlife.se/wp-content/uploads/sites/22/2019/08/FIV-2017-1-LR.pdf#page=20",
        "BirdLife Västmanland, n° 1 (2017), p. 20–21 — sortie de janvier 2017"
      ],
      [
        "https://www.utinaturen.nu/portfolio/rastasjon/",
        "Guides naturalistes — oiseaux des deux lacs"
      ],
      [
        "https://mapcarta.com/N1679405587",
        "Repère Råstahällen"
      ]
    ],
    "points": [
      {
        "name": "Råstahällen · chemin de rive sud-ouest",
        "bearing": 45,
        "coordinates": [
          59.37141,
          17.98464
        ],
        "subject": "Portraits de hérons, eau libre et arrière-plan de roseaux."
      },
      {
        "name": "Rive est · ouverture en eau",
        "bearing": 270,
        "coordinates": null,
        "subject": "Fuligules, foulques et gallinules ; choisir une ouverture depuis le chemin."
      },
      {
        "name": "Rive nord · bord des roseaux",
        "bearing": 180,
        "coordinates": null,
        "subject": "Petits oiseaux et Râle d’eau historiquement signalé ; rester sur le chemin."
      }
    ]
  },
  "stockholm-kyrksjon": {
    "name": "Kyrksjön — ponton ouest",
    "coordinates": [
      59.349427,
      17.913834
    ],
    "access": "Suivre les sentiers de Kyrksjölöten jusqu’au ponton ouest indiqué par la Ville de Stockholm.",
    "rules": "Rester sur le ponton et les chemins au bord de la végétation.",
    "notes": "Le ponton permet d’attendre les grèbes et de cadrer les oiseaux sur l’eau.",
    "sources": [
      [
        "https://www.naturkartan.se/sv/stockholms-lan/fagelskadning-vid-kyrksjon",
        "Ville de Stockholm — ponton et oiseaux"
      ]
    ],
    "points": [
      {
        "name": "Ponton ouest",
        "bearing": 90,
        "coordinates": [
          59.349427,
          17.913834
        ],
        "subject": "Plans bas sur l’eau, grèbes et reflets."
      },
      {
        "name": "Chemin de rive · lisière",
        "bearing": null,
        "coordinates": null,
        "subject": "Petits oiseaux en sous-bois ; repérer les trouées lumineuses."
      }
    ]
  },
  "stockholm-judarskogen": {
    "name": "Judarskogen — lac Judarn",
    "coordinates": [
      59.33735,
      17.91355
    ],
    "access": "Métro jusqu’à Åkeshov ou Ängbyplan, puis sentier autour du lac. Le repère situe le lac.",
    "rules": "Rester sur les sentiers dans les secteurs humides.",
    "notes": "Parcourir lentement les lisières et faire des pauses d’écoute en sous-bois.",
    "sources": [
      [
        "https://www.lansstyrelsen.se/stockholm/besoksmal/naturreservat/judarskogen.html",
        "Länsstyrelsen — milieux et oiseaux"
      ],
      [
        "https://www.naturkartan.se/sv/stockholms-lan/judarskogen",
        "Ville de Stockholm — accès"
      ],
      [
        "https://www.geonames.org/2702862",
        "GeoNames — repère du lac"
      ],
      [
        "https://www.wikidata.org/wiki/Q130385009",
        "Coordonnées de l’aire est"
      ],
      [
        "https://www.naturkartan.se/en/stockholms-lan/grillplats-vid-ostra-delen-av-judarn",
        "Aire est"
      ],
      [
        "https://www.naturkartan.se/en/stockholms-lan/grillplats-vid-judarns-norra-strand",
        "Aire nord"
      ]
    ],
    "points": [
      {
        "name": "Aire publique à l’est de Judarn",
        "bearing": null,
        "coordinates": [
          59.3385795,
          17.9175688
        ],
        "subject": "Cadrer les rives du lac à travers les ouvertures ; position de l’aire, pas une promesse de visibilité."
      },
      {
        "name": "Rive nord · bord du lac",
        "bearing": 180,
        "coordinates": null,
        "subject": "Reflets, oiseaux d’eau et lisières ; rechercher un fond propre."
      },
      {
        "name": "Clairière au sud",
        "bearing": null,
        "coordinates": null,
        "subject": "Ambiance forestière et petits oiseaux ; orientation à relever."
      }
    ]
  },
  "stockholm-sabysjon": {
    "name": "Säbysjön — Västra Järvafältet",
    "coordinates": [
      59.435612,
      17.8733
    ],
    "access": "Depuis Akalla, passer par Hägerstalund vers le sud du lac. Le repère situe le lac. Le club ornithologique indique la tour de Fasanholmen et la rive ouest.",
    "rules": "Éviter de pénétrer dans la prairie de Säby, surtout au printemps et en période de reproduction.",
    "notes": "À l’automne, emporter une longue-vue pour les groupes de canards.",
    "sources": [
      [
        "https://jokhemsida.se/?page_id=42",
        "Club ornithologique de Järvafältet — accès et oiseaux"
      ],
      [
        "https://www.lansstyrelsen.se/stockholm/besoksmal/naturreservat/vastra-jarvafaltet.html",
        "Länsstyrelsen — réserve"
      ],
      [
        "https://www.rotter.se/premium/svenska-ortnamn?orderby=forsamling&ordering=ASC&start=264400",
        "Rötter — repère du lac"
      ]
    ],
    "points": [
      {
        "name": "Tour de Fasanholmen · secteur sud-est",
        "bearing": 315,
        "coordinates": null,
        "subject": "Canards et roselières ; panorama vers le lac, vérifier l’accès."
      },
      {
        "name": "Säby strandäng · chemin ouest",
        "bearing": 90,
        "coordinates": null,
        "subject": "Prairies et oiseaux en vol ; rester en dehors des prairies fermées."
      }
    ]
  },
  "stockholm-angarn": {
    "name": "Angarnssjöängen — entrée d’Örsta",
    "coordinates": [
      59.54108,
      18.16969
    ],
    "access": "Prendre le bus jusqu’à Örsta ou se garer à l’entrée d’Örsta, puis suivre les panneaux vers Midsommarberget et le secteur des tours.",
    "rules": "Suivre le balisage de la réserve et les limites de la zone de protection des oiseaux. Secteur de protection des oiseaux interdit du 1er avril au 30 septembre (voir carte de décision), en dehors des chemins autorisés.",
    "notes": "Prévoir de la focale pour les rapaces et choisir le point d’observation selon le vent.",
    "sources": [
      [
        "https://www.vallentuna.se/uppleva-och-gora/natur-friluftsliv-och-leder/naturreservat-angarnssjoangen",
        "Vallentuna — accès et points de vue"
      ],
      [
        "https://www.angarngruppen.se/?page_id=3644",
        "Angarngruppen — oiseaux et points de vue"
      ],
      [
        "https://mapcarta.com/W240653735",
        "Mapcarta — entrée d’Örsta"
      ],
      [
        "https://www.naturkartan.se/en/stockholms-lan/midsommarberget",
        "Point de vue"
      ],
      [
        "https://www.angarngruppen.se/wp-content/uploads/2020/04/Kartfolder-textsida-2020-04-converted.pdf",
        "Carte/points d’observation"
      ]
    ],
    "points": [
      {
        "name": "Midsommarberget · point de vue",
        "bearing": null,
        "coordinates": null,
        "subject": "Panorama des deux tiers du marais, rapaces et groupes d’oiseaux d’eau."
      },
      {
        "name": "Lundbydammen · plateforme WWF",
        "bearing": null,
        "coordinates": null,
        "subject": "Oiseaux près des îlots et de l’eau ; vérifier l’ouverture des chemins."
      }
    ]
  },
  "stockholm-fysingen": {
    "name": "Fysingen — entrée d’Åholmen",
    "coordinates": [
      59.573953,
      17.912208
    ],
    "access": "Se garer à Åholmen, au repère. En transports, bus jusqu’à Strömmens väg ou train jusqu’à Rosersberg puis marche vers la réserve.",
    "rules": "Le parking de Ströms gård est annoncé fermé et la liaison Åholmen–tour fait l’objet de travaux. Vérifier l’état du chemin avant la visite.",
    "notes": "Depuis les plateformes ouvertes, regarder les oiseaux d’eau et les rapaces qui longent la lisière des roseaux.",
    "sources": [
      [
        "https://www.lansstyrelsen.se/stockholm/besoksmal/naturreservat/fysingen.html",
        "Länsstyrelsen — accès et oiseaux"
      ],
      [
        "https://www.naturkartan.se/sv/stockholms-lan/parkering-sodra",
        "Naturkartan — repère d’Åholmen"
      ],
      [
        "https://www.naturkartan.se/sv/stockholms-lan/fysingen?guide_id=15",
        "Naturkartan — état du chemin"
      ],
      [
        "https://www.naturkartan.se/sv/stockholms-lan/fageltorn-2",
        "Tour"
      ]
    ],
    "points": [
      {
        "name": "Tour nord-ouest · plateforme",
        "bearing": 135,
        "coordinates": null,
        "subject": "Canards, roselières et rapaces ; vérifier impérativement l’accès et les travaux."
      },
      {
        "name": "Åholmen · entrée sud",
        "bearing": null,
        "coordinates": [
          59.573953,
          17.912208
        ],
        "subject": "Repère d’accès uniquement. Chercher une plateforme publique ouverte avant de choisir le cadrage."
      }
    ]
  },
  "stockholm-agestasjon": {
    "name": "Ågestasjön — observatoire",
    "coordinates": [
      59.220782,
      18.076729
    ],
    "access": "Rejoindre la tour indiquée sur Naturkartan. La plateforme inférieure est annoncée accessible aux fauteuils et poussettes.",
    "rules": "Zone de protection fermée au public du 15 avril au 15 juillet selon Naturkartan. Suivre la signalisation pour l’accès au point d’observation.",
    "notes": "Au printemps, écouter la roselière en soirée depuis la zone accessible.",
    "sources": [
      [
        "https://www.naturkartan.se/sv/stockholms-lan/fageltorn-vid-agestasjon",
        "Huddinge — observatoire, accès et oiseaux"
      ],
      [
        "https://www.geonames.org/10228493/agestasjoen.html",
        "Repère du centre du lac (axe indicatif)"
      ]
    ],
    "points": [
      {
        "name": "Observatoire · plateforme inférieure",
        "bearing": 330,
        "coordinates": [
          59.220782,
          18.076729
        ],
        "subject": "Cadrer vers le centre du lac au nord-nord-ouest ; vérifier les ouvertures de la plateforme autorisée."
      },
      {
        "name": "Lisière de roselière accessible",
        "bearing": null,
        "coordinates": null,
        "subject": "Photographier les passages au-dessus des roseaux ; respecter la zone interdite du 15 avril au 15 juillet."
      }
    ]
  },
  "stockholm-sandemar": {
    "name": "Sandemar — départ vers les prés salés",
    "coordinates": [
      59.12738,
      18.35601
    ],
    "access": "Suivre le sentier balisé depuis le départ indiqué près du parking. Le gestionnaire annonce que la tour a été démontée.",
    "rules": "Certaines prairies sont fermées du 1er mars au 31 août. Observer depuis les chemins ouverts.",
    "notes": "Privilégier la longue-vue pour les limicoles et les groupes de fuligules.",
    "sources": [
      [
        "https://www.lansstyrelsen.se/stockholm/besoksmal/naturreservat/sandemar",
        "Länsstyrelsen — tour, réglementation et oiseaux"
      ],
      [
        "https://utflyktskartan.se/leder/vandringsstig-till-fageltornet-sandemar-haninge/",
        "Utflyktskartan — repère de départ du sentier"
      ]
    ],
    "points": [
      {
        "name": "Départ du sentier · accès",
        "bearing": null,
        "coordinates": [
          59.12738,
          18.35601
        ],
        "subject": "Repère d’accès, pas un point de prise de vue."
      },
      {
        "name": "Chemin public vers les prés salés",
        "bearing": null,
        "coordinates": null,
        "subject": "Limicoles et anatidés sur les hauts-fonds ; ne pas entrer dans les prés fermés. Ancienne tour démontée."
      }
    ]
  },
  "stockholm-galo": {
    "name": "Gålö — Skälåker et Havtornsudd",
    "coordinates": [
      59.09825,
      18.322478
    ],
    "access": "Le repère situe la plage de Skälåker. Prendre le sentier côtier vers Havtornsudd pour l’observation en mer.",
    "rules": "Respecter le balisage de la réserve et observer depuis la terre ferme.",
    "notes": "Longue-vue utile par mer calme. Le passage des oiseaux marins est documenté au printemps et à l’automne.",
    "sources": [
      [
        "https://www.naturkartan.se/sv/stockholms-lan/skalaker-och-havtornsudd",
        "Naturkartan — sentier et migration"
      ],
      [
        "https://svenska-badplatser.se/badplatser/galo-skalaker/",
        "Svenska Badplatser — repère de Skälåker"
      ],
      [
        "https://commons.wikimedia.org/wiki/File:Havtornsudd_2018_04.jpg",
        "Repère photographié sur le sentier"
      ]
    ],
    "points": [
      {
        "name": "Skälåker · plage",
        "bearing": null,
        "coordinates": [
          59.09825,
          18.322478
        ],
        "subject": "Eau libre depuis la plage publique ; choisir l’axe en fonction des oiseaux et du vent."
      },
      {
        "name": "Havtornsudd · sentier littoral",
        "bearing": null,
        "coordinates": [
          59.096161,
          18.343291
        ],
        "subject": "Vues vers la mer depuis les abords du sentier ; vérifier pente, rochers glissants et dégagement."
      }
    ]
  },
  "stockholm-tyresta": {
    "name": "Tyresta by — observatoire",
    "coordinates": [
      59.163023,
      18.244487
    ],
    "access": "Depuis le naturum, traverser le village, passer la grande grange et suivre le chemin de gravier à droite vers l’observatoire.",
    "rules": "Suivre le balisage local à travers les pâtures.",
    "notes": "Regarder les canards au printemps depuis l’observatoire. Une focale longue permet de cadrer les oiseaux sur l’eau.",
    "sources": [
      [
        "https://www.naturkartan.se/sv/stockholms-lan/fageltornet",
        "Naturkartan et Stiftelsen Tyrestaskogen — observatoire et oiseaux"
      ],
      [
        "https://www.lansstyrelsen.se/stockholm/besoksmal/naturreservat/tyresta-naturreservat",
        "Länsstyrelsen — réserve et accès"
      ],
      [
        "https://freakmaps.com/fr/sweden-stockholm-county/protected-areas",
        "Freakmaps / OpenStreetMap — carte des aires protégées du comté"
      ]
    ],
    "points": [
      {
        "name": "Observatoire de Tyresta by",
        "bearing": null,
        "coordinates": [
          59.163023,
          18.244487
        ],
        "subject": "Canards et oiseaux de prairie depuis la plateforme ; choisir la direction selon leur position."
      },
      {
        "name": "Chemin du village et lisière",
        "bearing": null,
        "coordinates": null,
        "subject": "Petits oiseaux et ambiance des bois ; rester sur les chemins publics."
      }
    ]
  },
  "stockholm-lissmasjon": {
    "name": "Lissmasjön — plateforme est",
    "coordinates": [
      59.174916,
      18.071849
    ],
    "access": "Suivre le parcours depuis le parking de l’entrée Lissmasjön jusqu’à la plateforme de la rive est. Le gestionnaire indique un accès adapté aux fauteuils et poussettes.",
    "rules": "Observer depuis les aménagements et respecter les consignes près des pâtures.",
    "notes": "Au printemps, écouter la Bécassine des marais en soirée depuis le ponton.",
    "sources": [
      [
        "https://www.naturkartan.se/sv/stockholms-lan/spana-efter-faglar-fran-tillganglig-plattform-vid-lissmasjon",
        "Naturkartan et Huddinge — plateforme, accès et oiseaux"
      ],
      [
        "https://www.lansstyrelsen.se/stockholm/besoksmal/naturreservat/Lissmadalen",
        "Länsstyrelsen — réserve"
      ],
      [
        "https://freakmaps.com/fr/sweden-stockholm-county/protected-areas",
        "Freakmaps / OpenStreetMap — carte des aires protégées du comté"
      ]
    ],
    "points": [
      {
        "name": "Plateforme est de Lissmasjön",
        "bearing": 270,
        "coordinates": [
          59.174916,
          18.071849
        ],
        "subject": "Oiseaux d’eau et prairies humides ; lumière de face le matin, reflets le soir."
      },
      {
        "name": "Chemin autorisé côté plateforme",
        "bearing": null,
        "coordinates": null,
        "subject": "Oiseaux en vol et détails des roseaux ; ne pas sortir des chemins."
      }
    ]
  },
  "stockholm-ragsved": {
    "name": "Rågsved — tour de Magelungen",
    "coordinates": [
      59.249427,
      18.047725
    ],
    "access": "Rejoindre la tour par les sentiers indiqués sur la carte de la Ville. Le repère est celui de l’observatoire Naturkartan.",
    "rules": "Suivre la signalisation de la réserve et observer les roselières depuis les aménagements. Ne pas entrer dans le secteur fermé de l’ancien stand de tir.",
    "notes": "Balayer d’abord l’eau libre aux jumelles, puis attendre les oiseaux en bordure des roseaux.",
    "sources": [
      [
        "https://parker.stockholm/naturreservat/ragsved/",
        "Ville de Stockholm — réserve et espèces"
      ],
      [
        "https://www.naturkartan.se/sv/stockholms-lan/fageltorn-ragsveds-naturreservat",
        "Naturkartan — repère de la tour"
      ],
      [
        "https://freakmaps.com/fr/sweden-stockholm-county/protected-areas",
        "Freakmaps / OpenStreetMap — carte des aires protégées du comté"
      ]
    ],
    "points": [
      {
        "name": "Tour de Magelungen",
        "bearing": null,
        "coordinates": [
          59.249427,
          18.047725
        ],
        "subject": "Observer l’eau libre et les roselières depuis la tour ; relever l’axe réellement dégagé."
      },
      {
        "name": "Chemins publics de Fagersjöviken",
        "bearing": null,
        "coordinates": null,
        "subject": "Chercher les ouvertures sur la roselière, oiseaux en vol."
      }
    ]
  },
  "stockholm-strommen": {
    "name": "Strömmen — Strömparterren et Skeppsholmen",
    "coordinates": [
      59.32834,
      18.07061
    ],
    "access": "Métro bleu jusqu’à Kungsträdgården, puis Karl XII:s torg et Norrbro ; accès à Strömparterren par les escaliers ou l’ascenseur. Continuer par Strömkajen, Skeppsholmen et Kastellholmen (environ 2 km depuis la statue de Karl XII).",
    "rules": "Rester sur les quais et chemins publics ; garder ses distances, ne pas nourrir les oiseaux et rester prudent près des quais humides ou verglacés.",
    "notes": "En décembre, privilégier 10 h–13 h 30. Chercher les contre-plongées depuis les marches accessibles de Strömparterren, les reflets des bâtiments et les envols vers Strömbron ; guetter les cormorans sur les perchoirs et le pygargue au-dessus du secteur. Utiliser une focale plus courte pour associer oiseaux et ville. Présences saisonnières documentées, pas de garantie de présence le jour même.",
    "sources": [
      [
        "https://miljobarometern.stockholm.se/content/docs/tema/natur/Faglar/strommen_skylt.pdf",
        "Ville de Stockholm — panneau des oiseaux présents à Strömmen"
      ],
      [
        "https://parker.stockholm/siteassets/parker-och-natur/naturreservat/foldrar-och-filer/faglar_pa_stommen.pdf",
        "Ville et association ornithologique — guide hivernal"
      ],
      [
        "https://www.nationalstadsparken.se/om-parken/djur/faglar/",
        "Parc national urbain — pygargue en hiver"
      ],
      [
        "https://www.naturkartan.se/en/stockholms-lan/stromparterren-stockholms-strom",
        "Naturkartan — accès public à Strömparterren"
      ],
      [
        "https://www.naturskyddsforeningen.se/engagera-dig/kalender/stockholms-lan-vinterliv-vid-stockholms-vatten-2026-12-27-4050d/",
        "Naturskyddsföreningen — itinéraire des quais, 2 km"
      ],
      [
        "https://commons.wikimedia.org/wiki/Category:Str%C3%B6mparterren",
        "Repère géographique de Strömparterren"
      ],
      [
        "https://mapcarta.com/W1234982011",
        "Pont Kastellholmsbron"
      ],
      [
        "https://www.shothotspot.com/hotspot/stockholm/skeppsholm-bridge",
        "Repère Skeppsholmsbron"
      ]
    ],
    "points": [
      {
        "name": "Strömparterren · quai public",
        "bearing": 90,
        "coordinates": [
          59.32834,
          18.07061
        ],
        "subject": "Oiseaux d’eau au niveau du courant, reflets, envols vers Strömbron."
      },
      {
        "name": "Skeppsholmsbron · pont",
        "bearing": 225,
        "coordinates": [
          59.32753,
          18.07874
        ],
        "subject": "Oiseaux en contexte urbain ; cadrer vers le palais et Gamla Stan."
      },
      {
        "name": "Kastellholmsbron · pont",
        "bearing": 90,
        "coordinates": [
          59.3237,
          18.08766
        ],
        "subject": "Silhouettes, cormorans et trafic maritime, fonds dégagés."
      }
    ]
  },
  "stockholm-lotsjon": {
    "name": "Lötsjön — Golfängarna",
    "coordinates": [
      59.37167,
      17.9675
    ],
    "access": "Métro bleu jusqu’à Duvbo ou Hallonbergen, puis environ 5–7 min de marche vers Gröna Stugan et la rive (distance indicative 0,4–0,6 km). Bus 504/506 arrêt Lötsjön, à proximité de la rive ouest. On peut poursuivre vers Råstasjön par Golfängarna.",
    "rules": "Rester sur les chemins publics, ne pas déranger les oiseaux sur les îlots et respecter le règlement de la réserve.",
    "notes": "En hiver, cibler les zones d’eau libre, les oiseaux au repos sur les nouveaux perchoirs et les petits oiseaux de lisière. Favoriser le côté sud pour photographier vers le nord avec le soleil derrière soi, lorsque le ciel est dégagé. Les mentions d’hivernage historiques ne constituent pas une observation récente.",
    "sources": [
      [
        "https://www.sundbyberg.se/uppleva-och-gora/idrott-motion-och-friluftsliv/friluftsliv-och-motion/parker-gronomraden-och-naturreservat/lotsjon-golfangarnas-naturreservat",
        "Ville de Sundbyberg — réserve et accès"
      ],
      [
        "https://www.sundbyberg.se/arkiv/nyheter/2026/2026-04-08-fran-stangsel-till-fagelplatser-i-lotsjon",
        "Ville — aménagements pour oiseaux, 8 avril 2026"
      ],
      [
        "https://cdn.birdlife.se/wp-content/uploads/sites/22/2019/08/FIV-2017-1-LR.pdf#page=20",
        "BirdLife Västmanland, n° 1 (2017), p. 20 — sortie de janvier 2017"
      ],
      [
        "https://www.utinaturen.nu/portfolio/rastasjon/",
        "Guides naturalistes — oiseaux des deux lacs"
      ],
      [
        "https://www.gronastugan.se/kontakt",
        "Gröna Stugan — accès en transports"
      ],
      [
        "https://www.wikidata.org/wiki/Q6711368",
        "Wikidata — repère du lac"
      ],
      [
        "https://www.lanstrafik.se/en/stop/lotsjon/",
        "Repère arrêt ouest"
      ],
      [
        "https://mapcarta.com/W693957022",
        "Repère aire sportive est"
      ]
    ],
    "points": [
      {
        "name": "Rive ouest · près de Gröna Stugan",
        "bearing": null,
        "coordinates": [
          59.37181,
          17.9629
        ],
        "subject": "Repère de l’arrêt Lötsjön ; rejoindre la rive publique, choisir le cadrage vers l’eau et les îlots."
      },
      {
        "name": "Golfängarna · chemin côté est",
        "bearing": null,
        "coordinates": [
          59.37138,
          17.97292
        ],
        "subject": "Secteur de l’aire sportive ; rejoindre le chemin de rive pour cadrer vers le lac."
      },
      {
        "name": "Rive sud · eau et îlots",
        "bearing": 0,
        "coordinates": null,
        "subject": "Portraits éclairés de face en hiver par ciel dégagé ; confirmer le point sur le terrain."
      }
    ]
  }
};

function basePoints(siteId, generic) {
  const stockholm = stockholmSites[siteId];
  const isBasLac = siteId === 'bas-lac';
  const isLeche = siteId === 'leche';
  return generic ? [
  {name:'Repère du lieu',bearing:null,coordinates:generic.coordinates,subject:'Repère de départ à ajuster selon le terrain'}
] : stockholm ? stockholm.points : isBasLac ? [
  {name:'Môle côté lac', bearing:222, coordinates:[46.9988376,7.0172762], subject:'Cadrer vers l’eau libre dans l’axe du môle'},
  {name:'Chemin du môle · vue latérale', bearing:135, coordinates:[47.0000246,7.0186835], subject:'Cadrer vers l’eau et les bordures depuis le chemin'}
] : isLeche ? [
  {name:'Ponton cartographié', bearing:220, coordinates:[45.9730096,6.1431578], subject:'Cadrer dans la longueur de l’étang'},
  {name:'Sentier côté ouest', bearing:100, coordinates:[45.9726584,6.1424339], subject:'Vues vers l’eau et la berge opposée'},
  {name:'Sentier côté sud', bearing:20, coordinates:[45.9719812,6.1427482], subject:'Reflets et plans larges dans l’axe de l’eau'}
] : [
  {name:'Point de vue sur le lac', bearing:325, coordinates:[45.7942499,6.2225876], subject:'Oiseaux sur l’eau et reflets'},
  {name:'Tour de Beauvivier', bearing:285, coordinates:[45.7954916,6.2250981], subject:'Plans larges sur l’eau et les roseaux'},
  {name:'Platelage de la roselière', bearing:55, coordinates:[45.7946622,6.2239714], subject:'Oiseaux dans les ouvertures de la roselière'}
];
}
function readSettings(siteId, generic) {
  try { return JSON.parse(localStorage.getItem('rdr-photo-' + (generic ? 'lieu:' + generic.key : siteId))) || {}; }
  catch { return {}; }
}
function coordinates(point, saved) {
  const valid = value => Array.isArray(value) && value.length === 2 && value.every(Number.isFinite)
    && Math.abs(value[0]) <= 90 && Math.abs(value[1]) <= 180;
  if (valid(saved?.coordinates)) return saved.coordinates;
  return valid(point.coordinates) ? point.coordinates : null;
}
window.rozelieresPhotoSites = {stockholmSites, basePoints, readSettings, coordinates};
})();
