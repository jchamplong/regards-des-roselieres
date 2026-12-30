# Regards des roselières — Journal de bord
Dernière mise à jour : 23 décembre 2026. Référence technique : 2.8.0-alpha.6.32. Dernière campagne exhaustive chiffrée retrouvée : alpha 2.2, 63/63. Publication 6.31 à confirmer.
## Pack Stockholm (SE-AB) — v3 (23 décembre 2026)
- 15 lieux au lieu de 13 : Strömmen–Strömparterren/Skeppsholmen et Lötsjön–Golfängarna ajoutés ; Isbladskärret enrichi avec le secteur Blockhusudden et le bateau SL 80 ; accès et conseils d’hiver de Råstasjön précisés. Les mentions documentées distinguent les données historiques (BirdLife, janvier 2017) des informations saisonnières non datées. Les 13 noms, repères et données d’origine sont conservés ; aucun changement de code PWA ni de données personnelles. Validation du format du pack et de son catalogue ; essais terrain à faire.

## Préparation photo Stockholm — alpha 6.32
- 15 fiches du pack Stockholm, 34 points/secteurs proposés (les repères sans position ou axe vérifié restent à préciser sur le terrain). Calcul local Europe/Stockholm (date, lever/coucher, heures dorées/bleues, plage plus lumineuse, créneaux d’orientation), position et axe ajustables localement. Correction du raccourci d’heure dorée/bleue qui capturait le dernier instant. Contrôles en simulation : les 18 fiches s’ouvrent (15 Stockholm + 3 anciens pilotes), raccourcis dans les plages affichées, 23 décembre à Stockholm environ 08:45–14:50, 21 juin environ 03:31–22:09. Carte, accès et conditions réelles à tester sur téléphone.

## Actualisation du 23 décembre 2026
| Version | Évolution | Référence |
|---|---|---|
| 6.27 | Pilote lumière/cadrage : carte, soleil, heures bleues et dorées, Bout du Lac et Lèche | 8d2894b1 |
| 6.28 | Ajout réserve du Bas-Lac de Neuchâtel | 08ab3e83 |
| 6.29 | Agrandissement du pilote sur téléphone | 78e394c4 |
| 6.30 | Regroupement et espacement des boutons de sortie (numéro déduit de la séquence) | 425f3f59 |
| 6.31 | Fiches lieux par rubriques repliables ; pilote dans Photos, conseils et outils de préparation | PR #66, f8b9120f |
| Série 6.26–6.27 | Aide intégrée par rubrique ; numéro exact non établi | PR #64, bf64073b |
Documents complémentaires : [Changelog](CHANGELOG.md), [Feuille de route](FEUILLE_DE_ROUTE.md), [Validations](SUIVI_VALIDATIONS.md). Les sections anciennes sont conservées comme instantanés historiques ; leurs statuts ne prévalent pas sur la présente actualisation.
### Propositions récentes (origine d'après échanges disponibles)
| ID | Origine | Proposition | État |
|---|---|---|---|
| U-18 | Utilisateur | Comptes et partage choisi | Intégré en bêta privée ; essais réels à compléter |
| U-19 | Utilisateur | Aide intégrée | Fusionnée, PR #64 |
| U-20 | Utilisateur | Heures bleues, carte des orientations photo | Intégré, terrain à valider |
| U-21 | Utilisateur | Étang de la Lèche et Bas-Lac dans pilote | Intégré |
| U-22 | Utilisateur | Agrandir module photo mobile | Intégré |
| U-23 | Utilisateur | Réorganiser boutons sortie | Intégré |
| U-24 | Utilisateur | Clarifier fiches lieux et ranger outil photo dans rubrique préparation | Fusionné, PR #66 |
| U-25 | Utilisateur | Repères identification décalés et cliquables ; répartition européenne identifiable | Intégré selon historique ; contrôle mobile |
| U-26 | Utilisateur | Éviter doubles partages, enregistrer nom, clarifier compte et accueil | Intégré 6.24–6.26 |
| U-27 | Utilisateur | Enrichir littoraux, packs et présences documentées | En cours, plusieurs lots intégrés |
| A-13 | Assistant / commun | Pilote lumière et cadrage avant généralisation | Intégré sur trois lieux, essais terrain |
| A-14 | Assistant / commun | Reconnaissance locale avec suggestions | Intégré, tests complémentaires |
| A-15 | Assistant | Séparer changelog, feuille de route et validations | Réalisé par cette actualisation |
Attributions communes conservées lorsque l'origine précise n'est pas établie. U-04 et A-10 : cartographie hors ligne désormais mise en œuvre pour des packs, couverture et tests à poursuivre. U-11, A-04 et A-09 : catalogue initial illustré, extension continue. A-12 : organisation en conversations spécialisées adoptée.
## V2.8.0-alpha.6.27 · Pilote photo

Accès depuis les fiches du Bout du Lac d’Annecy et de l’étang de la Lèche. Le module affiche les heures bleues et dorées, la direction du soleil, les cadrages conseillés et les notes locales. Les emplacements et axes du pilote restent à confirmer sur le terrain. Les points secondaires des fiches de lieux pourront être reliés au module après ces essais.

## Versions précédentes · 22 décembre 2026

**V2.8.0-alpha.6.26**, fusionnée et publiée. [Application](https://jchamplong.github.io/regards-des-roselieres/) · [PR 63](https://github.com/jchamplong/regards-des-roselieres/pull/63) · [Déploiement](https://github.com/jchamplong/regards-des-roselieres/actions/runs/51073859424)

| Version ou série | Évolution publiée | Vérification ou suite |
| --- | --- | --- |
| 6.1 à 6.4 | Récupération du mot de passe, synchronisation des photos de lieux sur activation, filtre des lieux personnels, rattachement à un territoire et renommage. | Redirection Supabase corrigée. Reclassement et renommage vérifiés sur des données de test. |
| 6.2 à 6.14 | Extension du catalogue et des illustrations, pack Stockholm, rapprochement des lieux personnels et carte de répartition européenne. Accueil réorganisé en 6.12. | Consulter les sections historiques pour les lots et le détail des packs. |
| 6.15 à 6.16 | Classement des espèces par milieu ou par nom, filtres Favoris et Carnet. Recherche de lieux visible avec panneau de filtres repliable. | Parcours validé avant fusion. |
| 6.17 à 6.19 | Fusion des modifications indépendantes du carnet, résolution par fiche pour les conflits identifiables, date et révision de synchronisation, indicateur d’activité et invitations depuis le groupe privé. | Synchronisation par fiche vérifiée en simulation. Fabienne a pu créer son mot de passe après correction des droits serveur. |
| 6.20 à 6.22 | Proposition d’installation après connexion, observations partagées par auteur, nom d’affichage, fiches avec miniatures, commentaire et lieu sur choix explicite, compteur sur l’accueil. | Droits d’accès vérifiés. Parcours complet à revalider avec deux comptes. |
| 6.23 à 6.24 | Reconnaissance locale sur photo de 149 espèces du catalogue, recadrage, suggestions et ouverture d’une fiche ou du carnet. Tuiles de l’accueil réorganisées. | Essais sur photos difficiles validés par Jean-Marc avant intégration. Hors connexion et performances sur plusieurs appareils à vérifier. |
| 6.25 | Réponse vide de Supabase traitée correctement après enregistrement du nom et prévention des nouveaux doubles partages. | Déduplication vérifiée en base. Les doublons historiques peuvent être retirés manuellement du groupe. |
| 6.26 | Regroupement de la page Compte et synchronisation par usage. | Rendu connecté vérifié en simulation, avec et sans droit d’inviter. Contrôle sur téléphone à faire. |


## Méthode
U = proposition utilisateur ; A = proposition assistant ; C = décision commune ou origine historique incertaine. Statuts : proposée, planifiée, en cours, fusionnée, validée, reportée. Une fusion ne vaut pas validation. Les éléments antérieurs à alpha 2.1 sont reconstitués à partir des échanges disponibles ; attribution et dates anciennes à confirmer. Ce registre ne prétend pas être exhaustif des échanges anciens.
## Historique
| Version | Évolution | État |
|---|---|---|
| 2.0–2.1 | Catalogue, fiches, calendrier, cartes, sorties, photos, duplication, bilan | Validé selon historique |
| 2.2 | Carte générale, filtres espèce/département/période, lieux personnels et saisie libre | Validé ; accès nouvelle sortie à corriger |
| 2.3 | Accès planification, illustrations, photos lieux, hors connexion | Validé ; lisibilité sombre à améliorer |
| 2.4–2.4.1 | Miniatures des lieux et ouverture des fiches | Validé |
| 2.5 | Fonds randonnée/OSM, modification lieux, GPS, fiches lieux | Validé partiellement ; GPS à corriger |
| 2.6 | Ma position, coordonnées et cartes individuelles | Validé ; lisibilité sombre à surveiller |
| 2.7–2.7.1 | Numéro de version, ergonomie des fiches | Historique partiel |
| 2.7.2 | Consultation/modification/suppression notes, liens carnet/sorties, retour fiche oiseau, historique | Validé |
| 2.7.3 | Observation préremplie depuis fiche oiseau, navigation | Validé |
| 2.7.4–2.7.5 | Accueil aquarellé, tuiles, pictogrammes, six illustrations, thèmes et hors connexion | 19/19 pour 2.7.5 |
| 2.8 alpha 1 | Carnet en liste, création séparée, lieux libres/assistés, espèces multiples et facultatives | 46/49 ; trois corrections demandées |
| 2.8 alpha 2 | Retour sortie, assistance lieux, GPS avec progression | 49/51 ; deux corrections ergonomiques |
| 2.8 alpha 2.1 | Trois modes de saisie carnet, résultats immédiats pour sorties | Fusion PR #10 ; retour favorable utilisateur |
| 2.8 alpha 2.2 | Regroupements, tri, filtres et indicateurs | Fusion PR #11 ; 63/63 |
| 2.8 alpha 3 | Catalogue intégralement illustré | Fusionnée et publiée, test Android à faire |
## Registre des propositions
| ID | Origine | Proposition | Version | Statut |
|---|---|---|---|---|
| C-01 | Historique | Application PWA Android, quatre départements, catalogue et calendrier | 2.0+ | Validée |
| C-02 | Historique | Cartes, filtres, fiches lieux, lieux personnels, GPS | 2.2–2.6 | Validée, améliorations restantes |
| C-03 | Historique | Sorties planifiées, actives, clôturées, duplicables et bilan | 2.0+ | Validée |
| C-04 | Historique | Carnet lié aux sorties, espèces photographiées, export et sauvegarde JSON | 2.7.2+ | Validée |
| U-01 | Utilisateur | Regroupement mensuel du carnet | alpha 2.2 | Validée |
| U-02 | Utilisateur | Renforcer les filtres et tris | alpha 2.2 | Validée |
| U-03 | Utilisateur | Indication colorée des filtres actifs | alpha 2.2 | Validée |
| U-04 | Utilisateur | Cartographie hors connexion par département | alpha 5 | Planifiée |
| U-05 | Utilisateur | Liste des notes puis bouton nouvelle note | alpha 1 | Validée |
| U-06 | Utilisateur | Retour vers sortie après observation | alpha 2 | Validée |
| U-07 | Utilisateur | Assistance lieux identique pour sorties et carnet, département et carte | alpha 2–2.1 | Validée |
| U-08 | Utilisateur | Indication de progression GPS | alpha 2 | Validée |
| U-09 | Utilisateur | Carte comme troisième mode indépendant dans carnet | alpha 2.1 | Validée |
| U-10 | Utilisateur | Résultats immédiats de recherche assistée sortie | alpha 2.1 | Validée |
| U-11 | Utilisateur | Transparence autour des oiseaux | alpha 3 | En cours |
| U-12 | Utilisateur | Corriger positions lieux, orientation randonnée, miniatures à côté du point, lisibilité sombre | alpha 4–5 | À vérifier / planifiée |
| U-13 | Utilisateur | Clarifier Carnet, Sortie, Mes sorties | à définir | Proposée |
| U-14 | Utilisateur | Retour après observation depuis fiche oiseau vers contexte initial | alpha 2 | À vérifier spécifiquement |
| U-15 | Utilisateur | Uniformiser tuiles et pictogrammes | 2.7.5 | Validée selon historique |
| U-16 | Utilisateur | Journal de bord dans projet et GitHub, actualisé après fusion | documentation | Retenue |
| U-17 | Utilisateur | Lien HTTPS de chaque version candidate et validation Android avant fusion | Procédure de livraison | Retenue |
| A-01 | Assistant | Compteur de filtres actifs | alpha 2.2 | Validée |
| A-02 | Assistant | Étiquettes de critères supprimables individuellement | alpha 2.2 | Validée |
| A-03 | Assistant | Mémoriser mode de classement | alpha 2.2 | Validée |
| A-04 | Assistant | Illustrations par lots de six, validation avant intégration | alpha 3 | En cours |
| A-05 | Assistant | Groupes repliables avec compteurs ; année, lieu, espèce, liste | alpha 2.2 | Validée |
| A-06 | Assistant | Filtres cumulables période, saison, dates, département, lieu, espèce, photo, sortie, recherche libre | alpha 2.2 | Validée |
| A-07 | Assistant | Tri récent, ancien, lieu A–Z ; compteurs résultats et espèces | alpha 2.2 | Validée |
| A-08 | Assistant | Trois états bouton filtre, réinitialisation | alpha 2.2 | Validée |
| A-09 | Assistant | Aquarelle naturaliste, WebP optimisé, fonds transparents, cache hors connexion | alpha 3 | En cours |
| A-10 | Assistant | Étudier PMTiles/MapLibre ou alternative et source autorisée pour cartes hors connexion | alpha 5 | Planifiée |
| A-11 | Assistant | Assistance préparation sorties, saisonnalité, météo, observations récentes | bêta | Planifiée |
| A-12 | Assistant | Branches indépendantes, une conversation responsable des fusions, journal commun | documentation | Proposée |
## Validation alpha 2.2 — 3 décembre 2026
Interface 4/4 ; présentation carnet 8/8 ; classement et tri 10/10 ; filtres 16/16 ; ergonomie filtres 9/9 ; non-régression 16/16. Total 63/63, aucune anomalie, aucun test restant. Sauvegarde/restauration, GPS, export CSV et carnet hors connexion validés par utilisateur.
## Alpha 3 — illustrations
Six illustrations déjà intégrées selon historique : Martin-pêcheur, Grande Aigrette, Héron cendré, Gorgebleue à miroir, Grèbe huppé, Phragmite des joncs. Lot 1 validé : Bruant des roseaux, Verdier d’Europe, Rossignol philomèle, Étourneau sansonnet, Fauvette des jardins, Pouillot fitis. Lot 2 validé le 4 décembre 2026 : Hirondelle de rivage, Hirondelle rustique, Hirondelle de fenêtre, Martinet noir, Locustelle luscinioïde, Rousserolle turdoïde. Lot 3 validé le 4 décembre 2026 : Rousserolle effarvatte, Panure à moustaches, Rémiz penduline, Buse variable, Busard Saint-Martin, Busard des roseaux. Le 4 décembre 2026, intégration des 18 fichiers des lots 1 à 3 sur la base de l’alpha 2.2 validée. Les 24 illustrations aquarellées sont utilisées dans le catalogue et les fiches et incluses dans le cache hors connexion. Le 4 décembre 2026, à la demande de Jean-Marc, la [PR nº 12](https://github.com/jchamplong/regards-des-roselieres/pull/12) a été fusionnée (`0dae356`) pour permettre le test sur le site public. GitHub Pages a confirmé la publication. Vérification Android à faire sur les miniatures et les fiches en thèmes clair et sombre, puis en mode avion après un premier chargement en ligne.

À chaque production ou retouche d’illustrations, proposer dans le même message un lien de téléchargement vers les fichiers réalisés. Fournir le lien de la planche pour la validation. Dès que Jean-Marc valide une planche, préparer et mettre à disposition au téléchargement un fichier WebP individuel sans légende pour chaque illustration du lot, sans attendre de demande supplémentaire. Fournir les liens par espèce et, si une archive est préparée, le lien du lot complet.

Sur chaque planche complète, inscrire le nom français de chaque espèce directement sous son illustration.

Lot 4 : planche validée par Jean-Marc. Six WebP individuels détourés, vérifiés sur fond clair et sombre puis intégrés au catalogue, aux fiches et au cache hors connexion le 4 décembre 2026 : Bécassine des marais, Héron pourpré, Blongios nain, Butor étoilé, Râle d’eau et Coucou gris.

Lot 5 : planche validée par Jean-Marc. Six WebP individuels détourés et vérifiés sur fond clair et sombre, intégrés au catalogue, aux fiches et au cache hors connexion : Grèbe castagneux, Bouscarle de Cetti, Gallinule poule-d’eau, Bihoreau gris, Marouette ponctuée et Aigrette garzette.

## Feuille de route historique (22 décembre ; voir FEUILLE_DE_ROUTE.md pour les priorités actuelles)

| Priorité | Chantier | État et jalon |
| --- | --- | --- |
| 1 | Comptes et partage | Bêta privée accessible. Tester sur deux comptes l’affichage du nom, le partage répété, les options commentaire et lieu, la fiche partagée et le retrait. Vérifier le nouvel écran Compte sur téléphone. |
| 2 | Synchronisation et sauvegardes | Tester téléphone et PC avec saisie en mode avion, ajouts indépendants, conflit sur une même fiche, puis transfert et restauration des photos de lieux. Documenter les résultats sur Android, PC et iPad. |
| 3 | Reconnaissance sur photo | 149 espèces en ligne. Vérifier le chargement du modèle, la réutilisation hors connexion, les cas en dehors du catalogue et la qualité sur un jeu de photos de terrain. Examiner les synonymes pour les espèces encore non couvertes. |
| 4 | Packs et contenu ornithologique | Neuf packs listés dans le catalogue. Poursuivre la veille, les enrichissements documentés par site et les essais de cartographie hors connexion. |
| 5 | Préparation des sorties et stabilisation | Préparation, suivi et bilan déjà disponibles. Étudier l’ajout de météo et de saisonnalité au parcours, puis élargir le pilote après validation des points précédents. |

Pour chaque version candidate, proposer un aperçu HTTPS avant fusion et consigner les vérifications faites sur l’adresse officielle après publication.

## Publication de l’alpha 4.1

Le 5 décembre 2026, à la demande de Jean-Marc, la [PR nº 13](https://github.com/jchamplong/regards-des-roselieres/pull/13) a été fusionnée (`7114821`) pour permettre les essais sur le site public. [Déploiement GitHub Pages réussi](https://github.com/jchamplong/regards-des-roselieres/actions/runs/47526809676). Validation Android en attente.

## Cadrage historique — synchronisation personnelle et partage des observations

Chantier de cadrage proposé par Jean-Marc. Objectif : distribuer l’application à d’autres observateurs, leur permettre de créer un compte et de choisir les données qu’ils partagent.

- Distribuer d’abord la PWA via un lien HTTPS et l’installation depuis le navigateur. Étudier une distribution en boutique selon les besoins du pilote.
- Conserver la saisie terrain hors connexion et le carnet privé par défaut. Prévoir l’import volontaire des données existantes depuis une sauvegarde JSON et la synchronisation à la reconnexion, avec gestion des doublons, des conflits et des suppressions.
- Tester le partage d’observations choisies en lecture seule avec un petit groupe sur invitation. Définir les champs visibles, le retrait du partage et le traitement des coordonnées sensibles, des notes et des photos, y compris les métadonnées GPS des images.
- Évaluer un service hébergé pour les comptes, la base et les photos. Vérifier les droits d’accès côté serveur et prévoir l’export et la suppression du compte avant ouverture élargie.

Premier jalon : utiliser le même compte privé sur un téléphone et un ordinateur. Apporter un carnet existant par import volontaire, saisir une observation hors ligne, la retrouver sur le second appareil après reconnexion, puis vérifier qu’une correction effectuée sur l’ordinateur remonte sur le téléphone. Vérifier ensuite ce parcours sur iPad. Le carnet, les sorties et les lieux personnels sont les données prioritaires. Le traitement des photos et des préférences reste à préciser.

Second jalon : ajouter un autre compte invité et vérifier que seules les observations choisies sont visibles par ce compte, puis que le retrait du partage prend effet. Le choix du fournisseur et le calendrier restent à cadrer.

## Photos des lieux

- Photos personnelles : synchroniser les images entre les appareils du même compte, avec un stockage privé et une association stable au lieu. Prévoir l’envoi à la reconnexion, le remplacement et la suppression. Les photos déjà présentes sur un appareil pourront être importées sur demande.
- Lieux du catalogue : associer progressivement une photo de référence à chaque fiche, avec crédit, source, licence et miniature. Utiliser des images du lieu dont l’utilisation dans l’application est autorisée.
- Affichage : utiliser la photo personnelle en priorité, puis la photo de référence. Les lieux personnels peuvent recevoir une photo ajoutée par leur propriétaire.

Premier essai : ajouter une photo à un lieu sur le téléphone hors connexion, la retrouver sur le PC après reconnexion, puis vérifier le remplacement et la suppression sur les deux appareils.

## Cadrage historique — création d’un compte depuis l’application

À prévoir dans la prochaine évolution avec les photos des lieux. Ajouter « Créer un compte » dans « Compte et synchronisation » pour que l’utilisateur puisse saisir son adresse et choisir son mot de passe dans l’application. Utiliser Supabase Auth et confirmer l’adresse avant la première connexion.

Pour le pilote, privilégier les inscriptions sur invitation avec validation côté serveur. Un nouveau compte dispose d’un carnet privé. L’accès au groupe de partage reste soumis à une invitation distincte. Prévoir le parcours de réinitialisation du mot de passe, les erreurs d’inscription et la connexion avec les comptes existants.

Premier essai : depuis un navigateur vierge, créer un compte invité, confirmer l’adresse, se connecter, puis vérifier que le carnet privé fonctionne et qu’aucune observation du groupe n’est visible avant autorisation.

## Publication de l’alpha 6.1

La PR nº 36 a été fusionnée. Le premier déploiement GitHub Pages a expiré en file d’attente et le redémarrage de cette exécution est resté en attente. Un nouveau déploiement depuis `main` est lancé. La disponibilité publique reste à confirmer.

## Règle de création des packs géographiques

Pour chaque nouveau pack, comparer les espèces dont la présence est documentée sur les lieux du pack avec le catalogue de Regards des roselières, en utilisant les noms scientifiques pour éviter les doublons.

- Réutiliser les fiches et les illustrations des espèces déjà au catalogue.
- Pour chaque espèce absente, créer une fiche et une illustration dédiée dans le même lot que le pack. Prévoir un WebP individuel sur fond transparent, au cadrage et à l’échelle cohérents avec les séries validées, avec le nom de l’espèce affiché sous le visuel. Vérifier le détourage sur fond clair et sombre, puis intégrer le visuel au cache hors connexion.
- Rattacher chaque présence documentée au lieu concerné avec sa source et, si elle est connue, la période d’observation. Vérifier avant publication que les fiches sont accessibles depuis les lieux et que les illustrations s’affichent hors connexion après installation.

Cette règle s’applique dès le pack Stockholm, qui a fait ressortir neuf espèces absentes du catalogue lors de sa préparation.

## Pack Stockholm — 16 décembre 2026

La PR nº 37 a été fusionnée dans `main` (`14da9f6`). L’alpha 6.2 ajoute 10 lieux, 9 fiches d’espèces illustrées et 26 mentions de présence documentée. Le Pigeon colombin et le Chevalier sylvain ont été retouchés après relecture de la planche. Les neuf WebP transparents ont été contrôlés et le cache a été renouvelé. La publication sur GitHub Pages et le test Android restent à vérifier.

## Stockholm v2 · Rapprochement des lieux personnels

La PR nº 41 a été fusionnée (`b7d1dfa`). Le pack atteint 13 lieux avec Tyresta by, Lissmasjön et Rågsved. L’alpha 6.5 propose de relier les doublons détectés aux fiches du pack, après choix de l’utilisateur. Le rapprochement est réversible. Les règles de rapprochement et de dissociation ont été vérifiées sur des données simulées.

## Procédure de maintenance
À chaque fusion : ajouter version, date, PR/commit, propositions concernées, état de publication, anomalies connues et tests attendus. Après retour utilisateur : consigner résultats, corrections et statut. Mettre à jour la copie projet et le fichier GitHub. Ne pas écraser les anciennes décisions. Les mises à jour sont réalisées lors des échanges, pas automatiquement en arrière-plan.
## Prévisualisation HTTPS avant fusion

Depuis le 4 décembre 2026, chaque version proposée à Jean-Marc pour vérification doit disposer d’un lien HTTPS ouvrable directement dans Chrome sur Android. La prévisualisation est déployée depuis le commit exact de la branche candidate, sur une origine distincte de l’application publique afin d’isoler le carnet, les réglages et les caches hors connexion.

1. Vérifier que le lien ouvre la bonne version et que les ressources de la PWA sont disponibles.
2. Transmettre le lien, la version, le commit et les points à vérifier. Pour tester le hors connexion, ouvrir d’abord l’application en ligne, puis la recharger en mode avion.
3. Attendre la validation explicite de Jean-Marc avant toute fusion. Si le code change après le test, fournir une prévisualisation du nouveau commit et demander de valider les changements.
4. Consigner le lien, le commit testé et le résultat dans ce journal.

## Références
- Application : https://jchamplong.github.io/regards-des-roselieres/
- PR alpha 2.1 : https://github.com/jchamplong/regards-des-roselieres/pull/10
- PR alpha 2.2 : https://github.com/jchamplong/regards-des-roselieres/pull/11

### Illustrations du lot 6 — 8 décembre 2026

La planche a été validée. La Foulque macroule, le Canard colvert, la Nette rousse, le Fuligule morillon, la Sarcelle d’hiver et le Vanneau huppé sont intégrés au catalogue, aux fiches espèces et au cache hors connexion.

### Balbuzard pêcheur — 8 décembre 2026

Illustration validée, exportée en WebP transparent et intégrée au catalogue, aux fiches espèces et au cache hors connexion. Le catalogue des 42 espèces dispose désormais d’une illustration pour chaque fiche.

### Lot Lacs — 8 décembre 2026

Six espèces illustrées ajoutées au catalogue et au cache hors connexion : Harle bièvre, Grand Cormoran, Fuligule milouin, Cygne tuberculé, Canard chipeau, Mouette rieuse.

Les six WebP du lot Lacs ont été remplacés par les détourages corrigés et validés, avec renouvellement du cache hors connexion.


## Retour Android sur l’alpha 4.1

Jean-Marc a exécuté les 12 tests de la grille. Il signale que le formulaire prérempli ouvert depuis la fiche d’un lieu affiche le bas de la page. Aucun autre problème signalé. Il souhaite aussi retrouver dans la sortie les espèces à présence documentée et celles dont l’habitat est favorable. La candidate alpha 4.3 corrige le défilement et propose deux listes repliables avec miniatures. Essai Android de la candidate à faire.

### Illustrations et repères d’identification — 18 décembre 2026

Huit illustrations ajoutées au catalogue et au cache hors connexion, avec des repères cliquables dans les fiches espèces.

### Repères des espèces illustrées — 18 décembre 2026

Les 66 fiches illustrées proposent des critères visuels. Les neuf fiches déjà annotées proposent des flèches cliquables. Les 57 autres affichent leurs critères sous l’illustration.

Les 57 illustrations restantes ont reçu deux flèches d’identification chacune, positionnées sur les détails visibles des images publiées. Les 66 fiches illustrées disposent désormais de repères cliquables.

### Deuxième lot de huit illustrations — 18 décembre 2026

Les huit illustrations de la planche validée sont intégrées avec leurs repères cliquables et mises en cache pour la consultation hors connexion.

### Lots 3 et 4 d’illustrations — 18 décembre 2026

Seize WebP des planches validées sont intégrés aux fiches espèces avec leurs flèches d’identification et mis en cache pour la consultation hors connexion.

### Lots 5 et 6 d’illustrations — 18 décembre 2026

Seize WebP des planches corrigées et validées sont intégrés aux fiches espèces avec leurs flèches d’identification et mis en cache pour la consultation hors connexion.

### Lots 7 et 8 d’illustrations — 20 décembre 2026

Seize WebP des planches validées sont intégrés aux fiches espèces avec leurs flèches d’identification et mis en cache pour la consultation hors connexion.

### Lots 9 et 10 d’illustrations — 20 décembre 2026

Seize illustrations individuelles WebP avec transparence, repères d’identification cliquables et mise en cache hors connexion. Planches validées, export individuel disponible dans les archives des lots.

### Lots 11 et 12 d’illustrations — 20 décembre 2026

Seize illustrations individuelles WebP avec transparence, repères d’identification cliquables et mise en cache hors connexion. Les fichiers individuels sont disponibles dans les archives des lots.

### Lots 13 et 14 — Oiseaux des littoraux français — 21 décembre 2026

Douze WebP individuels détourés à partir des planches corrigées. Les fiches disposent de repères d’identification cliquables et les images sont incluses dans le cache hors connexion. Fichiers individuels disponibles dans les archives des lots.

### Illustration du Garrot à œil d’or — 25 décembre 2026

La fiche du Garrot à œil d’or présente un mâle nuptial en WebP transparent, avec quatre repères d’identification cliquables. L’image est incluse dans le cache hors connexion.

### Comparaison des plumages mâle et femelle

Premier comparatif sur la fiche du Garrot à œil d’or, avec vues Mâle, Femelle et Comparer, repères cliquables et illustrations hors connexion. Le format est destiné aux espèces dont les différences aident à l’identification sur le terrain. Les nouvelles planches passent par la validation habituelle avant publication.

### Comparatifs de plumage des canards

Ajout des femelles du Colvert, du Chipeau, du Souchet, de la Sarcelle d’hiver, du Fuligule morillon et du Fuligule milouin, avec repères cliquables et mise en cache hors connexion.

### Deuxième série de comparatifs de canards

Ajout des femelles de la Nette rousse, du Harle bièvre, de l’Eider à duvet, de la Harelde boréale et du Tadorne de Belon. Création de la fiche du Canard siffleur avec les deux plumages. Les sept nouveaux WebP et leurs repères sont disponibles hors connexion après mise à jour.

### Comparatifs de plumage de seize passereaux — 26 décembre 2026

Intégration des deux planches validées de huit femelles, de la Panure à moustaches au Monticole de roche et du Bouvreuil pivoine au Bruant jaune. Les fiches proposent les vues Mâle, Femelle et Comparer, avec repères cliquables et images hors connexion.

### Seize nouveaux comparatifs de plumage — 26 décembre 2026

Ajout des deux planches validées, du Bruant zizi au Martin-pêcheur d’Europe et du Pic épeiche au Faisan de Colchide. Les fiches proposent les vues Mâle, Femelle et Comparer, avec repères cliquables et illustrations hors connexion.

### Seize nouveaux comparatifs de plumage — 26 décembre 2026

Intégration des deux planches validées, de la Gorgebleue à miroir à l’Étourneau sansonnet et du Combattant varié au Vanneau huppé. Bec de la Barge rousse et huppe du Vanneau retouchés. La forme rousse du Coucou gris et les saisons des illustrations du Lagopède alpin sont indiquées. WebP et repères inclus hors connexion.

### Huit nouveaux comparatifs de plumage — 26 décembre 2026

Intégration des femelles de la planche 07, avec calotte jaune corrigée pour le Roitelet triple-bandeau. Les portraits dont le sexe ne peut être confirmé sont présentés comme adultes de référence. Les fiches signalent les indices discrets à recouper. Images transparentes mises en cache hors connexion.

### Rougegorge familier : comparaison adulte et juvénile

La fiche compare le plumage adulte à poitrine orange et le plumage juvénile brun moucheté. Les deux vues ont des repères cliquables et sont disponibles hors connexion après mise à jour.

La comparaison des âges reste limitée au Rougegorge familier. La série d’illustrations reprend avec les femelles lorsque la comparaison apporte un repère de terrain.

### Planche 08 des femelles — 27 décembre 2026

Comparatifs de la Sittelle torchepot, de l’Avocette élégante, du Balbuzard pêcheur et du Bécasseau variable. Repères cliquables et illustrations hors connexion.

### Planches 09 et 10 des femelles — 27 décembre 2026

Huit portraits validés, détourés et intégrés avec repères cliquables et cache hors connexion. Le portrait existant est présenté comme adulte de référence et les repères décrivent l’espèce.

### Planches 11 et 12 des femelles

Seize portraits sur fond transparent avec repères cliquables et cache hors connexion. Tache blanche de la nuque de la Mésange noire ajoutée, queue du Milan noir redessinée. Mention d’échelle ajoutée aux planches et aux comparatifs.

### Planches 13 et 14 des femelles

Seize portraits sur fond transparent avec repères cliquables et cache hors connexion. Les fiches comparent la femelle au portrait adulte de référence et précisent les limites du plumage pour déterminer le sexe.

### Planches 15 et 16 des femelles — 28 décembre 2026

Seize portraits sur fond transparent, repères cliquables et cache hors connexion. Les fiches comparent la femelle au portrait adulte de référence et précisent les limites du plumage pour déterminer le sexe.

### Planches 17 et 18 des femelles — 28 décembre 2026

Seize portraits validés sur fond transparent, avec comparatifs, repères cliquables et cache hors connexion.

### Planches 19 et 20 des femelles — 30 décembre 2026

Seize portraits validés sur fond transparent, avec comparatifs, repères cliquables et cache hors connexion.

### Retouche du Crave à bec rouge — 30 décembre 2026

Portrait de la femelle remplacé par la version validée au bec légèrement raccourci et moins arqué. Repère du bec repositionné.
