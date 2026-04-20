export type GridPosition = {
    x: number;
    y: number;
}

export type CombatUnit = {
    id: string;
    name: string;
    health: number;
    maxHealth: number;
    actionPoints: number;
    maxActionPoints: number;
    position: GridPosition; 
}

export type GameState = {
    units: CombatUnit[];
    selectedUnitId: string | null;
}