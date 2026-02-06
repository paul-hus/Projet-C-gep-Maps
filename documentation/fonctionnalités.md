# Fonctionnalités de Cégep Maps

## Fonctionnalités de base

### Fn : Afficher la carte du Cégep

L’application web permet d’afficher l’entièreté de la carte du Cégep, incluant, mais ne se limitant pas à :

- L’emplacement des bâtiments et stationnements à l’intérieur du campus
- L’emplacement des portes menant à l’intérieur du Cégep
- Une vue d’avion des corridors au niveau défini par l’utilisateur
- L’emplacement des escaliers dans les corridors
- L’emplacement de chaque classe dans les corridors
- L’emplacement des toilettes, fontaines d’eau, et tout autre endroit important
- Une légende permettant de trouver rapidement les sections du Cégep

Précisions :

- En dézoomant, la carte, les corridors et tous les marqueurs sur la carte disparaitront pour laisser la place à la légende
- Le niveau choisi par l’utilisateur ne changera pas l’apparence de la carte de l’extérieur de l’école
- L’utilisateur aura l’option de désactiver les marqueurs qu’il trouve inutiles

### Fn : Charger un itinéraire

Le site internet prendra soit la localisation de l’appareil de l’utilisateur, soit l’emplacement décidé par l’utilisateur, comme point initial. Ensuite, l’utilisateur choisira sa destination, soit une classe ou tout autre marqueur présents sur la carte. L’algorithme de Dijkstra sera ensuite responsable de trouver le chemin le plus court entre ces deux points d’après les possibilités de corridors, puis offrira ses directions pour le chemin à prendre. En plus d’afficher les directions textuellement, il y aura un chemin dessiné sur la carte du Cégep indiquant le trajet, la distance et le temps estimé.

Précision :

- L’itinéraire devra charger en moins de 15 secondes pour ne pas perdre l’utilisateur
- Dans le cas où la localisation est désactivée ou trop imprécise, l’utilisateur sera forcé de mettre sa position initiale
- Le processus d’utilisation doit être le plus intuitif que possible, par exemple ne pas bombarder l’utilisateur de questions

## Fonctionnalités intermédiaires

### Fn : Trouver des locaux libres

Inspiré fortement de l’implémentation actuelle sur [Omnivox](https://cstjean-estd.omnivox.ca/WebApplication/Module.LODE/Accueil/Index). Cependant, intégrer cette fonctionnalité dans ce site permettra aux utilisateurs de se diriger vers une classe libre sans avoir à quitter la page web et rechercher une classe libre sur Omnivox.

![L’implémentation actuelle sur Omnivox](omnivox_free_sit_in.png)

### Fn : Mettre en favoris des emplacements

L’utilisateur pourra mettre ses locaux en favoris pour ne pas avoir à les rechercher chaque fois qu’il souhaite s’y rendre.

### Fn : Partager son emplacement

Après s’être rendu à son local, l’utilisateur pourra partager son emplacement avec ses amis en leur envoyant un message leur indiquant le local et un lien vers le site qui donnera l’itinéraire vers ce local.

---

Retour au [README](../README.md)
