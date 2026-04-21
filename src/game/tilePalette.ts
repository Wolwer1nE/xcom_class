export const TileSetKey = 'battleTiles';
export const TileSetPath = '../../assets/tilemap_packed.png';

export const TilePalette = {
    land: [0, 24, 48],
    water: [1],
    road: [3],
    friendlyUnits: [283],
    enemyUnits: [355],
    obstacle: [359]
} as const;

export type TilePaletteKey = keyof typeof TilePalette;