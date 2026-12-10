export const GRID_SIZE = 10;
export const GRID_LINE_DISTANCE = 100;

export function snapToGrid(number) {
  return Math.round(number / GRID_SIZE) * GRID_SIZE;
}
