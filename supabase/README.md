# Comptes, synchronisation et groupe privé

État documenté pour **2.8.0-alpha.6.26**. [Journal et feuille de route](../JOURNAL_DE_BORD.md)

## Mise en service

1. Pour reconstruire le pilote, partir de `pilot.sql` et `next-release.sql`, puis reprendre les migrations appliquées au projet Supabase. Les scripts historiques couvrent la base du pilote et l’alpha 6.1. Les évolutions suivantes concernent notamment la réservation d’invitation, les droits du serveur sur le groupe, les profils d’auteur, les fiches partagées et leur déduplication.
2. Renseigner l’URL du projet et sa clé publiable dans `cloud-config.js`. Les clés d’administration restent côté serveur.
3. Configurer l’adresse officielle de l’application comme URL du site et de redirection dans Supabase Auth. Le hook `roselieres_private.before_user_created` contrôle les adresses autorisées. Vérifier les liens d’invitation et de récupération du mot de passe.
4. La fonction serveur [roselieres-invite](functions/roselieres-invite/index.ts) génère le lien et ajoute le compte au groupe. Seuls les comptes dont le droit `roselieres_inviter` a été attribué dans les métadonnées administratives peuvent générer un lien depuis l’application. L’invitant copie et transmet lui-même le lien.

## Données et commandes

| Bloc | Fonctionnement |
| --- | --- |
| Mon compte | Connexion et déconnexion. Une proposition d’installation s’affiche sur un appareil éligible. |
| Carnet et lieux personnels | Observations, sorties, lieux personnels et détails de lieux. La fusion conserve les modifications indépendantes lorsqu’une base commune est disponible et demande un choix lorsqu’une même fiche est en conflit. La date et la révision du dernier échange réussi sont affichées. |
| Photos de lieux | Synchronisation activée séparément sur chaque appareil. En cas de divergence, elle compare les collections et peut demander quelle copie conserver. Les photos de référence des fiches suivent leurs propres crédits. |
| Groupe privé | Les membres voient uniquement les publications du groupe. Espèces, date et territoire peuvent être complétés par le commentaire ou le nom du lieu choisis au partage. Le nom d’affichage est distinct de l’adresse e-mail. Une publication peut être retirée sans supprimer la note privée. |
| Invitations | Génération et copie du lien pour les comptes autorisés. L’invité ouvre le lien sur l’adresse officielle et définit son mot de passe. |

Les packs hors ligne, favoris et préférences restent stockés sur chaque appareil. Les appareils synchronisés doivent utiliser un catalogue compatible. Une sauvegarde JSON permet de conserver une copie des données de l’appareil.

## Parcours restant à vérifier

- Sur le même compte, tester un ajout hors connexion, deux ajouts indépendants et une modification contradictoire de la même fiche sur deux appareils.
- Sur le téléphone qui détient les photos de référence du compte, exporter une sauvegarde JSON, tester l’envoi, la récupération sur un second appareil, le remplacement et le retrait.
- Avec deux membres, changer le nom d’affichage, publier deux fois une nouvelle observation, vérifier qu’elle apparaît une seule fois, ouvrir sa fiche puis la retirer. Vérifier aussi l’absence d’accès pour un compte extérieur au groupe.
- Vérifier l’installation et la page Compte et synchronisation sur Android, sur PC et sur iPad.

**Déjà vérifié** — création du mot de passe par une première invitée, déduplication en base et rendu de la page Compte en simulation. Une publication antérieure à l’alpha 6.25 peut encore avoir un doublon historique à retirer manuellement.
