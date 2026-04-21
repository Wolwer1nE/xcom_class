import { GRID_COLUMNS, GRID_ROWS } from './constants';
import { TilePaletteKey } from './tilePalette';

import { CombatUnit, MapTile, GridPosition } from './types';

type GeneratorOptions = {
    width?: number;
    height?: number;
    friendlyCount?: number;
    enemyCount?: number;
}


type BattlefieldLayout ={
    map: MapTile[][];
    units: CombatUnit[];
}

export function generateBattlefield(options: GeneratorOptions = {}): BattlefieldLayout {

    const width = options.width || GRID_COLUMNS;
    const height = options.height || GRID_ROWS;
    const friendlyCount = options.friendlyCount || 3;
    const enemyCount = options.enemyCount || 5;

    const terrain = createIslandTerrain(width, height);
   // const features = createEmptyFeatures(width, height);
   // const roads = createRoads(terrain, features);

    // аналогично с юнитами
    const units: CombatUnit[] = createUnits(friendlyCount, enemyCount, terrain);

    return {
        map: terrain,
        units: units
    }
}
function createIslandTerrain(width: number, height: number): MapTile[][] {
    const map: MapTile[][] = [];
    for (let y = 0; y < height; y++) {
        const row: MapTile[] = Array.from({ length: width }, (_, x) => ({
            terrain: 'water',
            feature: 'none',
            position: { x, y },
            walkable: false,
            unit: null
        }));
        map.push(row);
    }

    const centerX = Math.floor(width / 2);
    const centerY = Math.floor(height / 2);
    const radiusX = width *0.30;
    const radiusY = height *0.35;

    const leftBump = centerX - radiusX; // тут уточняем выступ слева
    const rightBump = centerX + radiusX * 0.7; // тут уточняем выступ справа

    const bumpRadius = Math.min(radiusX, radiusY) * 0.4; // радиус выступов

    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
            if (isBorderCell(x, y, width, height)) {
                map[y][x].terrain = 'water';
                map[y][x].walkable = false;
                continue;
            }
            const dx = x - centerX;
            const dy = y - centerY;
            const isIsland = dx*dx+dy*dy <= radiusX*radiusX*0.5 + radiusY*radiusY*0.5; // тут уточняем форму острова

            const isLeftBump = Math.hypot(x - leftBump, y - centerY) <= bumpRadius;
            const isRightBump = Math.hypot(x - rightBump, y - centerY) <= bumpRadius;

            if (isIsland || isLeftBump || isRightBump) {
                map[y][x].terrain = 'land';
                map[y][x].walkable = true;
            }
        }
    }
    return map;
}

function createEmptyFeatures(width: number, height: number) {
    throw new Error('Function not implemented.');
}

function createRoads(terrain: MapTile[][] , features: void) {
    throw new Error('Function not implemented.');
}



function isBorderCell(x: number, y: number, width: number, height: number): boolean {
    return x === 0 || y === 0 || x === width - 1 || y === height - 1;
}

function createUnits(friendlyCount: number, enemyCount: number, terrain: MapTile[][]): CombatUnit[] {
    const units: CombatUnit[] = [];
    const friendlyPositions = collectSpawnPositions(terrain, 'friendly', friendlyCount);
    const enemyPositions = collectSpawnPositions(terrain, 'enemy', enemyCount);    
    friendlyPositions.forEach((pos, index) => {
            units.push({
            id: `friendly_${index}`,
            name: `Friendly ${index}`,
            health: 100,
            maxHealth: 100,
            actionPoints: 2,
            maxActionPoints: 2,
            position: pos,
            faction: 'friendly'
        });
    })
    enemyPositions.forEach((pos, index) => {
            units.push({
            id: `friendly_${index}`,
            name: `Friendly ${index}`,
            health: 100,
            maxHealth: 100,
            actionPoints: 2,
            maxActionPoints: 2,
            position: pos,
            faction: 'enemy'});
    });

    return units;
}



function collectSpawnPositions(terrain: MapTile[][], faction: string, count: number) {
    const candidates: Array<{position: GridPosition, score: number}> = [];
    const mapCenterX = Math.floor(terrain[0].length / 2);
    const mapCenterY = Math.floor(terrain.length / 2);
    for (let y = 0; y < terrain.length; y++) {
        for (let x = 0; x < terrain[y].length; x++) {
            let distFromCenter = Math.hypot(x - mapCenterX, y - mapCenterY);
            if (x < mapCenterX){
                distFromCenter *= -1;
            }
            const cell = terrain[y][x];
            if (cell.walkable && !cell.unit && cell.terrain === 'land') {
                candidates.push({ position: { x, y }, score: distFromCenter});
            }
        }
    }
    if (faction === 'friendly') {
        candidates.sort((a, b) => a.score - b.score); 
    }
    else {
        candidates.sort((a, b) => b.score - a.score);
    }
    return candidates.slice(0, count).map(c => c.position);
}

