# Regards des roselières
Guide ornithologique et carnet de terrain naturaliste.

## Version publiée · 2.8.0-alpha.6.31 (branche principale ; déploiement public à confirmer)

[Ouvrir l’application](https://jchamplong.github.io/regards-des-roselieres/) · [Journal](JOURNAL_DE_BORD.md) · [Versions](CHANGELOG.md) · [Feuille de route](FEUILLE_DE_ROUTE.md) · [Validations](SUIVI_VALIDATIONS.md) · [Comptes et synchronisation](supabase/README.md)

- Catalogue et fiches illustrées, cartes et packs de territoires, sorties et carnet d’observation.
- Reconnaissance sur photo de 149 espèces. Le modèle se charge à la demande et l’analyse se fait sur l’appareil.
- Synchronisation privée sur le même compte, photos de lieux sur activation et observations partagées dans un groupe sur invitation.

- Aide intégrée, pilote lumière et cadrage sur trois lieux, fiches lieux repliables et boutons de sortie réorganisés.

## Historique · 2.8.0-alpha.1 et validation du carnet

- Le carnet s’ouvre sur la liste des notes, avec une tuile Nouvelle note et un filtre par présence d’espèces photographiées.
- Le formulaire séparé permet de saisir le lieu librement ou de le rechercher parmi les lieux référencés et personnels. La carte permet de choisir les lieux disposant de coordonnées lorsque Leaflet est disponible.
- Les notes peuvent contenir plusieurs espèces photographiées et des espèces observées sans photo, choisies dans le catalogue ou ajoutées librement. Une ancienne note conserve son espèce et reprend l’état de sa case photo.
- La sauvegarde JSON reste compatible avec les anciennes notes. Le CSV distingue les deux listes d’espèces. Le cache PWA porte la version de l’alpha.

### Validation de l’alpha sur Android

| Parcours | Résultat attendu |
| --- | --- |
| Ouvrir Carnet, créer et annuler une note, puis modifier une note existante | La liste apparaît à l’ouverture. Annuler laisse les données intactes. |
| Créer une note sans espèce | La date et le texte sont conservés à la réouverture. |
| Rechercher un lieu référencé puis un lieu personnel. Essayer aussi la saisie libre et la sélection sur carte. | Le lieu choisi et son département sont repris. La carte conserve le reste du formulaire. |
| Ouvrir une fiche oiseau depuis un lieu, puis créer une observation | Le lieu et l’oiseau sont proposés. Après enregistrement ou annulation, retour à l’oiseau puis au lieu. |
| Créer une note pendant une sortie active, puis depuis l’éditeur d’une sortie | Le lieu et la sortie sont préremplis. L’association persiste à la réouverture. |
| Ajouter deux espèces photographiées et une hors catalogue. Ajouter aussi une espèce observée. | Le filtre photo affiche la note. Les espèces sont classées dans les bonnes listes. |
| Tester une ancienne note avec case photo cochée et une autre sans case cochée | Le filtre photo inclut uniquement la première. Les espèces restent visibles dans les deux cas. |
| Exporter puis restaurer une sauvegarde JSON avec photos personnelles et sorties | Notes, photos personnelles, préférences et associations sont conservées. |
| Recharger en ligne puis passer en mode avion | Le carnet, le catalogue, la recherche de lieux et les illustrations restent disponibles. Les fonds de carte distants dépendent de la connexion. |
| Passer en thème sombre puis clair | Les champs, sélections et boutons restent lisibles. |
