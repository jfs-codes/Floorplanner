<script>
  import "../../assets/css/floorplan.css";
  import Room from "../Room/Room.svelte";
  import Furniture from "../Furniture/Furniture.svelte";
  import { GRID_LINE_DISTANCE } from "../../util/grid.js";
  import { SCALE } from "../../util/scale.js";

  const { rooms, furniture, onMoveRoom, onMoveFurniture, onDeleteRoom, onDeleteFurniture } = $props();
</script>

<div class="floorplan" style="background-size: {GRID_LINE_DISTANCE * SCALE}px {GRID_LINE_DISTANCE * SCALE}px">
  {#each rooms as room (room.id)}
    <Room {room} onMove={onMoveRoom} onDelete={onDeleteRoom} />
  {/each}

  {#each furniture as item (item.id)}
    <Furniture {item} onMove={onMoveFurniture} onDelete={onDeleteFurniture} />
  {/each}
</div>
