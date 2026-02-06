// All rights reserved to AlgoDaily, at https://algodaily.com/lessons/an-illustrated-guide-to-dijkstras-algorithm/javascript

type Graph = {
    [key: string]: {
        [key: string]: number;
    };
};

type Table = {
    [key: string]: {
        vertex: string;
        cost: number;
    };
};

type FormattedGraph = {
    [key: string]: Array<{
        vertex: string;
        cost: number;
    }>;
};

const graph: Graph = {
    a: { b: 5, c: 2 },
    b: { a: 5, c: 7, d: 8 },
    c: { a: 2, b: 7, d: 4, e: 8 },
    d: { b: 8, c: 4, e: 6, f: 4 },
    e: { c: 8, d: 6, f: 3 },
    f: { e: 3, d: 4 },
};

const printTable = (table: Table): string => {
    return Object.keys(table)
        .map((vertex) => {
            const { vertex: from, cost } = table[vertex];
            return `${vertex}: ${cost} via ${from}`;
        })
        .join("\n");
};

const tracePath = (table: Table, start: string, end: string): string[] => {
    const path: string[] = [];
    let next = end;
    while (true) {
        path.unshift(next);
        if (next === start) {
            break;
        }
        try {
            next = table[next].vertex;
        } catch (e) {
            return [];
        }
    }

    return path;
};

const formatGraph = (g: Graph): FormattedGraph => {
    const tmp: FormattedGraph = {};
    Object.keys(g).forEach((k) => {
        const obj = g[k];
        const arr: { vertex: string; cost: number }[] = [];
        Object.keys(obj).forEach((v) => arr.push({ vertex: v, cost: obj[v] }));
        tmp[k] = arr;
    });
    return tmp;
};

const dijkstra = (graph: Graph, start: string, end: string): void => {
    const map = formatGraph(graph);

    const visited: string[] = [];
    const unvisited: string[] = [start];
    const shortestDistances: Table = { [start]: { vertex: start, cost: 0 } };

    let vertex: string | undefined;
    while ((vertex = unvisited.shift())) {
        // Explore unvisited neighbors
        const neighbors = map[vertex].filter(
            (n) => !visited.includes(n.vertex)
        );

        // Add neighbors to the unvisited list
        unvisited.push(...neighbors.map((n) => n.vertex));

        const costToVertex = shortestDistances[vertex].cost;

        for (const { vertex: to, cost } of neighbors) {
            const currCostToNeighbor =
                shortestDistances[to] && shortestDistances[to].cost;
            const newCostToNeighbor = costToVertex + cost;
            if (
                currCostToNeighbor == undefined ||
                newCostToNeighbor < currCostToNeighbor
            ) {
                // Update the table
                shortestDistances[to] = {
                    vertex: vertex,
                    cost: newCostToNeighbor,
                };
            }
        }

        visited.push(vertex);
    }

    console.log("Table of costs:");
    console.log(printTable(shortestDistances));

    const path = tracePath(shortestDistances, start, end);

    try {
        console.log(
            "Shortest path is: ",
            path.join(" -> "),
            " with weight ",
            shortestDistances[end].cost
        );
    } catch (e) {
        console.log("No path found");
    }
};

dijkstra(graph, "a", "f");
