import { GridPosition} from "./types";
import { TILE_SIZE } from "./constants";

export function FromGridToPixel(position: GridPosition) : { x: number; y: number } {
    return {
        x: position.x * TILE_SIZE,
        y: position.y * TILE_SIZE
    }
}