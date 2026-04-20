import * as Phaser from 'phaser';
import { GAME_WIDTH, GAME_HEIGHT, TILE_SIZE, GRID_ROWS, GRID_COLUMNS }
             from '../game/constants';

import { CreateDefaultState } from "../game/models/gameState";
import { CombatUnit } from '../game/types';
import { FromGridToPixel } from '../game/board';

export class BattleScene extends Phaser.Scene {

    drawUnit(unit: CombatUnit) : void {
        const { x, y } = FromGridToPixel(unit.position);
        this.add.ellipse(x + TILE_SIZE / 2, y + TILE_SIZE / 2, 
            TILE_SIZE * 0.8, TILE_SIZE * 0.8, 0x00FF00);
    }

    drawGrid() : void {
        const graphics = this.add.graphics();

        graphics.fillStyle(0x000000, 1);
        graphics.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

        for (let i = 0; i < GRID_COLUMNS; i++) {
            for (let j = 0; j < GRID_ROWS; j++) {
                graphics.lineStyle(2, 0xFFFFFF, 1);
                graphics.strokeRect(i * TILE_SIZE, j * TILE_SIZE, 
                    TILE_SIZE, TILE_SIZE);
            }
        }
    }

    create() : void {
        this.drawGrid();
        let gameState = CreateDefaultState();
        for (const unit of gameState.units) {
            this.drawUnit(unit);
        }
    }

}