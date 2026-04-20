import { GameState } from "../types";

export function CreateDefaultState() : GameState {
    return {
        units: [
            {
                id: "alpha",
                name: "Neo",
                health: 100,
                maxHealth: 100,
                actionPoints: 2,
                maxActionPoints: 2,
                position: { x: 0, y: 0 }
            },
            {
                id: "bravo",
                name: "Trinity",
                health: 100,
                maxHealth: 100,
                actionPoints: 2,
                maxActionPoints: 2,
                position: { x: 3, y: 3 }
            },
            {
                id: "charlie",
                name: "Morpheus",
                health: 100,
                maxHealth: 100,
                actionPoints: 2,
                maxActionPoints: 2,
                position: { x: 5, y: 5 }
            }
        ],
        selectedUnitId: null
    };
}
