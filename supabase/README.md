# Pilote privé sur plusieurs appareils

## Mise en service

1. Créer un projet Supabase et exécuter `pilot.sql` dans son éditeur SQL. Désactiver les inscriptions publiques dans les réglages Auth.
2. Ajouter deux comptes de test confirmés dans Auth. Les utilisateurs se connectent depuis **Menu → Compte et synchronisation**.
3. Renseigner l’URL HTTPS du projet et sa clé publiable dans `cloud-config.js`. Les clés d’administration doivent rester côté serveur.
4. Activer le partage pour les comptes invités en ajoutant leurs identifiants Auth dans `public.pilot_members` depuis l’éditeur SQL.

## Parcours de validation

- Sauvegarder le carnet actuel en JSON. Sur l’appareil qui le contient, connecter le premier compte puis confirmer le premier envoi.
- Sur un second appareil ou un profil vide, connecter le même compte. Vérifier les observations, les sorties et les lieux personnels.
- En mode avion, ajouter une note. Reconnecter l’appareil et vérifier la note sur le second appareil. Corriger la note sur le second appareil et vérifier le retour de la correction.
- Modifier le carnet sur les deux appareils avant de rétablir la connexion. Vérifier que l’application demande quelle copie conserver. La synchronisation du pilote traite le carnet comme un ensemble.
- Avec le second compte, vérifier qu’il voit uniquement les observations délibérément partagées par le premier. Retirer une observation et actualiser la vue du groupe. Se connecter avec un compte extérieur au groupe et vérifier que sa liste est vide.
- Vérifier le pilote sous Chrome Android, Chrome sur PC et Safari sur iPad.

La synchronisation inclut les observations, les sorties, les lieux personnels et les réglages de leurs fiches. Les photos, les favoris, les packs et les préférences sont stockés sur chaque appareil. Le partage transmet les noms d’espèces, la date et, quand il figure dans la liste des territoires, le territoire. Une session de connexion est conservée pendant la session du navigateur. Les appareils du pilote doivent utiliser la même version du catalogue.
