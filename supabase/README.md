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

La synchronisation inclut les observations, les sorties, les lieux personnels et les réglages de leurs fiches. Les favoris, les packs et les préférences sont stockés sur chaque appareil. Dans l’alpha 6.1, les photos de lieux peuvent aussi être synchronisées après activation dans le compte. Le partage transmet les noms d’espèces, la date et, quand il figure dans la liste des territoires, le territoire. Une session de connexion est conservée pendant la session du navigateur. Les appareils du pilote doivent utiliser la même version du catalogue.


## Alpha 6.1

1. Appliquer `next-release.sql` au projet pilote. La migration ajoute une copie privée des photos par compte et une liste privée d’adresses invitées.
2. Configurer l’URL publique de l’application comme URL du site et comme URL de redirection exacte dans Supabase Auth. Activer la confirmation d’adresse et configurer l’envoi des e-mails de confirmation et de récupération. Tester les retours des deux e-mails sur l’application.
3. Enregistrer et activer le hook PostgreSQL **Before User Created**, fonction `roselieres_private.before_user_created`. Ajouter uniquement les adresses autorisées à `roselieres_private.signup_invitations`. Vérifier qu’une adresse hors liste est rejetée avant d’ouvrir les inscriptions. Activer ensuite les inscriptions par e-mail et ajouter `signupEnabled: true` à la configuration publique du client. L’appartenance au groupe se gère toujours séparément dans `pilot_members`.
4. Dans **Compte et synchronisation**, tester **Activer la synchronisation des photos** avec le même compte sur deux appareils. Ajouter une photo hors ligne, reconnecter, puis vérifier sa récupération, son remplacement et son retrait. Répéter avec des modifications différentes sur les deux appareils. Vérifier également l’isolation avec le second compte de test.

Les photos restent sur l’appareil tant que la synchronisation n’y a pas été activée. En cas de divergence, le pilote demande quelle collection conserver. Les photos de référence sont indépendantes : leur crédit et licence figurent dans les fiches. La photo personnelle prend la priorité.
