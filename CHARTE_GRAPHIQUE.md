# Charte graphique de Regards des roselières

## Identité

L’accueil sert de référence visuelle. L’aquarelle évoque le terrain et les zones humides. Les illustrations ornithologiques restent au premier plan des fiches espèces. Les commandes et repères utilisent des pictogrammes sobres.

| Usage | Clair | Sombre |
| --- | --- | --- |
| Fond | `#f3efe5` | `#182821` |
| Surfaces | `#fffdf8` | `#263c32` |
| Texte | `#28302d` | `#f3efe5` |
| Vert forêt | `#203f35` | `#36584b` |

Les couleurs des repères cartographiques restent configurables. Sur la carte photo, le vert indique le cadrage et le jaune la direction du soleil.

## Typographie et composants

Georgia pour les titres. Police système pour le texte, les formulaires et les commandes. Conserver les cartes arrondies, les boutons principaux verts et les libellés courts. Prévoir des cibles tactiles d’au moins 44 px pour les commandes et un contour visible au clavier.

## Pictogrammes

Le fichier [pictogrammes.js](./pictogrammes.js) rassemble les pictogrammes de l’interface. Réutiliser un dessin existant avant d’en ajouter un. Pour une nouvelle icône, utiliser une grille SVG de 24 × 24, un trait de 1,7, des extrémités et jonctions arrondies et la couleur du texte (`currentColor`). Les pictogrammes de navigation s’affichent à 22 px. Ceux utilisés dans le texte suivent la taille de police.

L’appareil photo représente les espèces photographiées. L’œil représente les espèces observées sans photo. Une note mixte affiche les deux. Sur les cartes, l’appareil photo représente un point de prise de vue.

Associer chaque commande à un libellé visible ou accessible. Masquer le SVG aux lecteurs d’écran lorsque le texte ou le conteneur porte déjà ce libellé. Vérifier la lisibilité en thèmes clair et sombre et sur mobile. Les commandes fournies par les cartes tierces suivent leurs propres composants.

Les boutons affichent le pictogramme de leur action avant leur libellé. Une même action garde le même pictogramme dans le Carnet, les sorties, le compte et les outils photo. Pour une entrée qui ouvre une fiche ou un choix dont le titre varie, le chevron indique l’accès au détail. La navigation inférieure garde ses icônes au-dessus des libellés, aux dimensions d’origine.
