# Diagramme de classes de Cégep Maps

```mermaid
---
title: Diagramme de classes - Cégep Maps
---

classDiagram
    class Utilisateur
    class Visualiseur {
        - Zoom
        - Position de la carte
    }
    class Itinéraire {
        - Local de départ
        - Local d'arrivé
        - Liste d'étapes, une suite de chemins et de liens
    }
    class Carte {
        - Image, vectorielle ou bitmap
        - Taille de l'image
    }
    class Chemin {
        - Lettre et numéro d'étage
        - Longueur totale
    }
    class Local {
        - 2 numéros de porte
        - Position dans le chemin
    }
    class Lien {
        - Position dans le chemin
    }

    Utilisateur ..> Visualiseur
    Visualiseur --> Itinéraire : Visualise
    Visualiseur --> Carte : Visualise

    Chemin *-- "*" Local
    Chemin *-- "*" Lien

    Itinéraire o-- Chemin
    Itinéraire o-- Local
    Itinéraire o-- Lien
```

---

Retour au [README](../README.md)
