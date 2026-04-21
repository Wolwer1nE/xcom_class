import * as Phaser from 'phaser';
import { GAME_WIDTH, GAME_HEIGHT, TILE_SIZE, GRID_ROWS, GRID_COLUMNS, TILE_SCALE, TILE_SOURCE_SIZE }
             from '../game/constants';

import { CreateDefaultState } from "../game/models/gameState";
import { CombatUnit, MapTile } from '../game/types';
import { FromGridToPixel } from '../game/board';

import { TilePalette, TileSetKey, TileSetPath } from '../game/tilePalette';

import { generateBattlefield } from '../game/generateBattlefield';
export class BattleScene extends Phaser.Scene {

    preload() : void {

        // if (!this.textures.exists(TileSetKey)) {
        //     return;
        // }

        this.load.spritesheet(TileSetKey, TileSetPath, {
            frameWidth: TILE_SOURCE_SIZE,
            frameHeight: TILE_SOURCE_SIZE
        });
    }



    create() : void {
        const battlefield = generateBattlefield();
        this.drawMap(battlefield.map);
        this.drawUnits(battlefield.units);


    }

    drawMap(map: MapTile[][]) : void {
            for (let y = 0; y < map.length; y++) {
                for (let x = 0; x < map[y].length; x++) {
                    const tile = map[y][x];
                    // TODO нужно вывести правильный тип для кода тайла
                    const tileKey = TilePalette[tile.terrain][0];
                    const pixelPos = FromGridToPixel({ x, y });
                    this.add.image(pixelPos.x, pixelPos.y, TileSetKey, tileKey)
                        .setOrigin(0)
                        .setScale(TILE_SCALE) 
                        .setDepth(1);
                }
            }
    }

    drawUnits(units: CombatUnit[]) : void {
            for (const unit of units) { 
                const pixelPos = FromGridToPixel(unit.position);
                const tileKey = unit.faction === 'friendly' ? TilePalette.friendlyUnits[0] : TilePalette.enemyUnits[0];
                this.add.image(pixelPos.x, pixelPos.y, TileSetKey, tileKey)
                    .setOrigin(0)
                    .setScale(TILE_SCALE) 
                    .setDepth(2);
            }
    }

}