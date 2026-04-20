import * as Phaser from 'phaser';
import { GAME_WIDTH, GAME_HEIGHT } from './constants';
import { BattleScene } from '../scenes/BattleScenes';
export function createGameConfig(parent: string): Phaser.Types.Core.GameConfig {

    return {
        type: Phaser.AUTO,
        parent: parent,
        width: GAME_WIDTH,
        height: GAME_HEIGHT,
        scene: [BattleScene], //add scene
        render: {
            pixelArt: true, // зависит от того, какой будет ассет-пак
            roundPixels: true
        }
    };


}