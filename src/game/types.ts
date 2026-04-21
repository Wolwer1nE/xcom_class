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
    faction: UnitFaction;
}

export type GameState = {
    units: CombatUnit[];
    selectedUnitId: string | null;
}

export type TerrainType = 'land' | 'water'; 

export type FeatureType = 'none' | 'obstacle' | 'road'; 
export type UnitFaction = 'friendly' | 'enemy';

export type MapTile = {
    terrain: TerrainType;
    feature: FeatureType;
    unit: CombatUnit | null;
    position: GridPosition;
    walkable: boolean;
}