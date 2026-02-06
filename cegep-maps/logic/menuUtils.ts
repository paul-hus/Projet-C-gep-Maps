import { Cegep } from "../types/Cegep";
import cegepJson from "../data/data.json";
const cegep: Cegep = cegepJson as unknown as Cegep;

type Bundle = [number, string, [number, string]];

type dInput = string | number;

type Graph = { [key: number]: { [key: number]: number } };

type Links = { [link: string]: [number, "l" | "r" | "f"] };

type NumStr = [number, string];

type PathfindingGraph = {
    [key: string]: {
        vertex: string;
        cost: number;
    }[];
};

type Positions = { [name: string]: number };

export type Rooms = { [section: string]: string[][] };

export type Route = Map<string, [number, string]>;

/**
 * @returns toutes les locaux enregistrés, classé par section et en ordre
 * alphabétique selon l'identifiant
 */
export function getAllRooms(): Rooms {
    const keys: string[] = Object.keys(cegep.rooms).sort();
    const rooms: Rooms = {};

    for (const room of keys) {
        const section: string = cegep.rooms[room].hallway[0];
        const name: string = cegep.rooms[room].name;

        if (rooms[section]) rooms[section].push([room, name]);
        else rooms[section] = [[room, name]];
    }

    return rooms;
}

export class SearchAlgorithm {
    private vertices: string[];
    private graph: Graph;

    constructor() {
        this.vertices = this.generateVertices();
        this.graph = this.generateGraph();
    }

    private delta(start: dInput, end: dInput, absolute = true): number {
        let first: number = 0;
        let second: number = 0;

        try {
            first = parseFloat(start.toString());
            second = parseFloat(end.toString());
        } catch (e) {
            throw new Error(start + " or " + end + " is not a number");
        }

        if (!absolute) return parseFloat((second - first).toFixed(2));
        else return Math.abs(parseFloat((second - first).toFixed(2)));
    }

    private direction(position: Bundle): string {
        let direction: string = "";

        const nextDelta: number = position[2][0];
        const nextPositive: string = position[2][1].split("-")[0];
        const nextNegative: string =
            nextPositive === "f" ? "f" : nextPositive === "r" ? "l" : "r";

        const delta: number = position[0];
        const positive: string =
            position[1].split("-")[position[1].split("-").length - 1];
        const negative: string =
            positive === "f" ? "f" : positive === "r" ? "l" : "r";

        if (delta > 0 && position[1] === "stairs-stairs") direction = "u";
        else if (delta < 0 && position[1] === "stairs-stairs") direction = "d";
        else if (delta > 0) direction = positive;
        else if (delta < 0) direction = negative;
        else if (delta === 0) direction = "f";
        else throw new Error(position + " doesn't have a valid route");

        if (direction === "f") {
            if (nextPositive === "stairs") {
                if (nextDelta > 0) direction = positive;
                else if (nextDelta < 0) direction = negative;
            } else if (nextDelta > 0) direction = nextPositive;
            else if (nextDelta < 0) direction = nextNegative;
        }

        return direction;
    }

    private generateVertices(): string[] {
        const vertices: string[] = [];

        // Génère les arêtes impliquant deux corridors
        for (const hallway in cegep.hallways) {
            const links: Links = cegep.hallways[hallway].links;
            for (const link of Object.keys(links)) {
                const name: string = [hallway, link].sort().join("-");
                if (!vertices.includes(name)) vertices.push(name);
            }
        }

        // Génère les arêtes impliquant un escalier et son corridor
        for (const stair in cegep.stairs) {
            const hallway: string = cegep.stairs[stair].hallway;
            const name: string = stair.slice(0, 1) + stair.slice(2);
            vertices.push(hallway + "-" + name);
        }

        vertices.sort();
        return vertices;
    }

    private generateGraph(): Graph {
        const graph: Graph = {};

        // Pour tous les corridors enregistrés
        for (const source in cegep.hallways) {
            const positions: Positions = {};

            // Prend la position de tous les liens du corridor
            for (const hallway in cegep.hallways[source].links) {
                positions[hallway] = cegep.hallways[source].links[hallway][0];
            }

            // Prend la position de tout les escaliers du corridor
            for (const stair in cegep.stairs) {
                const name: string = stair.slice(0, 1) + stair.slice(2);
                if (cegep.stairs[stair].hallway === source) {
                    positions[name] = cegep.stairs[stair].position[0];
                }
            }

            // Pour toutes les combinaisons possibles de liens
            for (const start in positions) {
                for (const end in positions) {
                    if (start === end) continue;

                    const weight: number = this.delta(
                        positions[start],
                        positions[end]
                    );
                    const startName: string =
                        start.length === 4
                            ? source + "-" + start
                            : [source, start].sort().join("-");
                    const endName: string =
                        end.length === 4
                            ? source + "-" + end
                            : [source, end].sort().join("-");

                    // Les vertices sont converties en nombres
                    //  pour un plus petit graph
                    const startId: number = this.vertices.indexOf(startName);
                    const endId: number = this.vertices.indexOf(endName);

                    if (!graph[startId]) graph[startId] = {};
                    if (!graph[endId]) graph[endId] = {};

                    graph[startId][endId] = weight;
                    graph[endId][startId] = weight;
                }
            }
        }

        // Pour tous les escaliers enregistrés
        for (const source in cegep.stairs) {
            const positions: Positions = {};
            const links: string[] = Object.keys(cegep.stairs[source].links);

            const sourceHallway: string = cegep.stairs[source].hallway;
            const sourceLevel: number = parseInt(source[2]);
            const sourceName: string =
                sourceHallway + "-" + source.slice(0, 1) + source.slice(2);

            // S'il n'y a aucun lien, pas besoin de l'ajouter au graphe
            if (links.length === 0) continue;
            else
                for (const link of links) {
                    positions[link] = cegep.stairs[source].links[link][0];
                }

            // Cherche les escaliers sur d'autres étages qui lui sont lié
            for (const stair in cegep.stairs) {
                if (source === stair) continue;

                const stairHallway: string = cegep.stairs[stair].hallway;
                const stairLevel: number = parseInt(stair[2]);
                const stairName: string =
                    stairHallway + "-" + stair.slice(0, 1) + stair.slice(2);

                // exitPos = Position de la sortie de la source dans le corridor
                // position = Position des escaliers par rapport à son corridor
                const exitPos: number = positions[stairHallway];
                const position: number = cegep.stairs[stair].position[0];

                if (exitPos !== undefined && position === exitPos) {
                    const flight: number = cegep.stairs[source].flight;
                    const weight: number =
                        flight * this.delta(sourceLevel, stairLevel);

                    // Les vertices sont converties en nombres
                    //  pour un plus petit graph
                    const sourceId: number = this.vertices.indexOf(sourceName);
                    const stairId: number = this.vertices.indexOf(stairName);

                    if (!graph[sourceId]) graph[sourceId] = {};
                    if (!graph[stairId]) graph[stairId] = {};

                    graph[sourceId][stairId] = weight;
                    graph[stairId][sourceId] = weight;
                }
            }
        }

        return graph;
    }

    private generateRoute(path: string[]): Route {
        const route: Route = new Map();
        const hallwaysVisited: string[] = [];
        const hallwaysInfo: NumStr[] = [];
        const positions: NumStr[] = [];
        const newPath: string[] = [];

        // Crée les listes hallwaysVisited, positions et newPath
        for (const [index, vertex] of path.entries()) {
            const elements: string[] = vertex.split("-");
            const current: string = elements
                .filter((element) => {
                    // Quand c'est un escalier
                    if (element.length === 4) {
                        const stairLinks =
                            cegep.stairs[element[0] + "-" + element.slice(1)]
                                .links;
                        for (const link of Object.keys(stairLinks)) {
                            if (hallwaysVisited.includes(link)) return true;
                        }
                    }

                    // Quand c'est un couloir
                    for (let i = hallwaysVisited.length - 1; i >= 0; i--) {
                        if (element === hallwaysVisited[i]) return true;
                    }
                })
                .join("");
            const next: string = elements
                .filter((element) => element !== current)
                .join("");

            if (current.length !== 0) {
                newPath.push(current + "-" + next);
            } else if (hallwaysVisited.length === 0) {
                const name: string = next[0] + "-" + next.slice(1);
                const hallway: string = cegep.rooms[name].hallway;
                newPath.push(next + "-" + hallway);
            } else {
                const name: string = next[0] + "-" + next.slice(1);
                const hallway: string = cegep.rooms[name].hallway;
                newPath.push(hallway + "-" + next);
            }

            if (current.length === 0) {
                const name: string = next[0] + "-" + next.slice(1);

                hallwaysVisited.push(cegep.rooms[name].hallway);
                positions.push(cegep.rooms[name].position);
            } else if (current.length === 4) {
                const name: string = current[0] + "-" + current.slice(1);

                hallwaysVisited.push(next);
                positions.push([0, "stairs"], cegep.stairs[name].position);
            } else if (next.length === 4) {
                const name: string = next[0] + "-" + next.slice(1);
                const link: string = path[index + 1].split("-")[0];
                const deltaLevel: number = this.delta(link[1], next[1], false);

                hallwaysVisited.push(name);
                positions.push(cegep.stairs[name].position, [
                    cegep.stairs[name].flight * deltaLevel,
                    "stairs",
                ]);
            } else {
                hallwaysVisited.push(next);
                positions.push(
                    cegep.hallways[current].links[next],
                    cegep.hallways[next].links[current]
                );
            }
        }

        // Crée les informations sur les corridors visités
        for (let i = 0; i < positions.length - 1; i += 2) {
            const first: NumStr = positions[i];
            const second: NumStr = positions[i + 1];
            const name: string = first[1] + "-" + second[1];
            const delta: number = this.delta(first[0], second[0], false);

            hallwaysInfo.push([delta, name]);
        }

        // Appelle la fonction direction pour avoir le chemin à prendre
        for (const [index, info] of hallwaysInfo.entries()) {
            const vertex: string[] = newPath[index].split("-");
            const futureVertex: string[] = newPath[index + 1].split("-");
            const current: string = vertex[1];
            const next: string = futureVertex[1];

            const defaultInfo: NumStr = [1, "f"];
            const futureInfo: NumStr = hallwaysInfo[index + 1] ?? [0, ""];

            // Bundle les informations courantes avec celles future
            const bundle: Bundle = [info[0], info[1], futureInfo];
            const roomBundle: Bundle = [info[0], info[1][0], defaultInfo];
            const stairBundle: Bundle = [
                futureInfo[0],
                futureInfo[1][0],
                defaultInfo,
            ];

            if (index === 0) {
                const room: string = vertex[0] + "-" + current;
                const name: string = current + "-" + next;

                route.set(room, [0, this.direction(roomBundle)]);
                route.set(name, [Math.abs(info[0]), this.direction(bundle)]);
            }

            if (current.length === 4) {
                const stairs: string = current + "-" + futureVertex[0];
                const name: string = futureVertex[0] + "-" + next;

                route.set(stairs, [Math.abs(info[0]), this.direction(bundle)]);
                route.set(name, [0, this.direction(stairBundle)]);
            } else {
                const name: string = current + "-" + next;
                route.set(name, [Math.abs(info[0]), this.direction(bundle)]);
            }
        }

        return route;
    }

    private pathfinding(start: string, end: string): [number, string[]] {
        /**
         * Le code ci-dessous est copié du site Algodaily. (Référence dans le
         * README) Il est légèrement modifié pour les besoins de cette
         * application, mais le fonctionnement reste le même.
         */

        const graph: PathfindingGraph = {};

        Object.entries(this.graph).forEach(([key, value]) => {
            const array: { vertex: string; cost: number }[] = [];

            Object.entries(value).forEach(([link, weight]) =>
                array.push({ vertex: link, cost: weight })
            );

            graph[key] = array;
        });

        const visited: string[] = [];
        const unvisited: string[] = [start];
        const shortestDistances: {
            [key: string]: {
                vertex: string;
                cost: number;
            };
        } = { [start]: { vertex: start, cost: 0 } };

        let vertex: string | undefined;
        while ((vertex = unvisited.shift()) !== undefined) {
            const neighbors = graph[vertex].filter(
                (link) => !visited.includes(link.vertex)
            );

            unvisited.push(...neighbors.map((n) => n.vertex));

            const costToVertex = shortestDistances[vertex].cost;

            for (const { vertex: to, cost } of neighbors) {
                const currCostToNeighbor =
                    shortestDistances[to] && shortestDistances[to].cost;
                const newCostToNeighbor = parseFloat(
                    (costToVertex + cost).toFixed(2)
                );
                if (
                    currCostToNeighbor == undefined ||
                    newCostToNeighbor < currCostToNeighbor
                ) {
                    shortestDistances[to] = {
                        vertex: vertex,
                        cost: newCostToNeighbor,
                    };
                }
            }

            visited.push(vertex);
        }

        const path: string[] = [];
        let next = end;
        while (true) {
            path.unshift(next);
            if (next === start) {
                break;
            }
            next = shortestDistances[next].vertex;
        }

        return [shortestDistances[end].cost, path];
    }

    results(location: string, itinerary: string): [number, Route] {
        let firstHallway: string = "";
        let lastHallway: string = "";

        // S'assure que les locaux choisis existent dans le JSON
        try {
            firstHallway = cegep.rooms[location].hallway;
            lastHallway = cegep.rooms[itinerary].hallway;
        } catch (error) {
            throw new Error("Invalid starting or ending point");
        }

        // Cherches tous les noeuds possible pour partir et arriver
        const startPossibilities: string[] = this.vertices.filter(
            (v) => v.startsWith(firstHallway) || v.endsWith(firstHallway)
        );
        const endPossibilities: string[] = this.vertices.filter(
            (v) => v.startsWith(lastHallway) || v.endsWith(lastHallway)
        );

        let minWeight: number = Infinity;
        let minPath: string[] = [];

        // Si les deux locaux sont dans le même corridor, on a seulement besoin
        //  de calculer la différence de position entre les deux
        if (firstHallway === lastHallway) {
            minWeight = this.delta(
                cegep.rooms[location].position[0],
                cegep.rooms[itinerary].position[0]
            );
        } else {
            for (const start of startPossibilities) {
                // startLink = Un corridor collé au corridor de départ
                const startLink: string = start
                    .split("-")
                    .filter((v) => v !== firstHallway)
                    .join("");

                const locationPos: number = cegep.rooms[location].position[0];
                let linkPos1: number = 0;

                // Si le noeud est un escalier, la démarche est différente
                if (startLink.length === 4) {
                    const name: string =
                        startLink[0] + "-" + startLink.slice(1);
                    linkPos1 = cegep.stairs[name].position[0];
                } else
                    linkPos1 = cegep.hallways[firstHallway].links[startLink][0];

                const roomToNode: number = this.delta(locationPos, linkPos1);

                // Pour tous les noeuds connectés au local d'arrivé
                for (const end of endPossibilities) {
                    const endLink: string = end
                        .split("-")
                        .filter((v) => v !== lastHallway)
                        .join("");

                    const itineraryPos: number =
                        cegep.rooms[itinerary].position[0];
                    let linkPos2: number = 0;

                    if (endLink.length === 4) {
                        const name: string =
                            endLink[0] + "-" + endLink.slice(1);
                        linkPos2 = cegep.stairs[name].position[0];
                    } else
                        linkPos2 =
                            cegep.hallways[lastHallway].links[endLink][0];

                    const nodeToRoom: number = this.delta(
                        itineraryPos,
                        linkPos2
                    );

                    // Nécessaire car le graphe est fait d'index
                    const startId: number = this.vertices.indexOf(start);
                    const endId: number = this.vertices.indexOf(end);

                    const results: [number, string[]] = this.pathfinding(
                        startId.toString(),
                        endId.toString()
                    );

                    const weight: number = parseFloat(
                        (roomToNode + results[0] + nodeToRoom).toFixed(2)
                    );

                    if (results[1].length !== 0 && weight < minWeight) {
                        minWeight = weight;
                        minPath = results[1];
                    }
                }
            }
        }

        // Retourne les noeuds en texte lisible
        for (const [index, vertex] of minPath.entries()) {
            minPath[index] = this.vertices[parseInt(vertex)];
        }

        // Ajoute les locaux comme noeuds car ils sont inexistant dans le graphe
        minPath.splice(0, 0, location);
        minPath.push(itinerary);

        const path: Route = this.generateRoute(minPath);

        return [minWeight, path];
    }
}
