# Cas d'utilisation de Cégep Maps

```mermaid
---
title: Cas d'utilisations - Cégep Maps
---
flowchart LR
    user(["👨🏻 Utilisateur"])
    storage[(Base de donnée)]
    share_sheet>Feuille de partage<br/>de l'appareil]

    subgraph Système
        subgraph PMV
            show_map(Afficher et bouger<br/>la carte du Cégep)
            create_route(Créer et afficher l'itinéraire)
            search_classes(Rechercher des locaux)

            translate(Translater la carte dans<br/>toute les directions)
            zoom(Zoomer la carte en<br/>avant ou en arrière)
            levels(Changer l'étage<br/>observé)

            show_map --> translate
            show_map --> zoom
            show_map --> levels
        end

        choice(Choisir l'option selon<br/>les préférences)
        pref1(Chemin peut aller<br/>à l'extérieur)
        pref2(Chemin doit<br/>prendre l'ascenseur)
        pref3(Ajouter un point<br/>d'attrait avant l'arrivé)

        choice --> pref1
        choice --> pref2
        choice --> pref3

        find_classes(Trouver des locaux libres)
        favourite(Mettre en favoris<br/>des locaux)
        sharing_location(Partager sa localisation)

        research(Recherche textuelle)
        list(Choisir dans<br/>une liste)

        create_route --> choice
        find_classes --> research
        find_classes --> list
    end

    user --- show_map
    user --- search_classes
    user --- find_classes
    user --- create_route
    user --- favourite
    user --- sharing_location

    create_route -- Utilise --> show_map
    favourite -- Utilise --> storage
    sharing_location -- Utilise --> share_sheet

    style PMV fill:blue
```

---

Retour au [README](../README.md)
