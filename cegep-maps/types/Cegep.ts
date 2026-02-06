export interface Cegep {
    rooms: {
        [id: string]: {
            name: string;
            type: string;
            position: [number, "l" | "r" | "f"];
            hallway: string;
        };
    };
    stairs: {
        [id: string]: {
            flight: number;
            links: {
                [link: string]: [number, "l" | "r" | "f"];
            };
            position: [number, "l" | "r" | "f"];
            hallway: string;
        };
    };
    doors: {
        [id: string]: {
            links: {
                [link: string]: [number, "l" | "r" | "f"];
            };
            position: number;
            hallway: string;
        };
    };
    hallways: {
        [id: string]: {
            links: {
                [link: string]: [number, "l" | "r" | "f"];
            };
        };
    };
}
