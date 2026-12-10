<script>
  import "../../assets/css/floorplan.css";
  import Room from "../Room/Room.svelte";
  import Furniture from "../Furniture/Furniture.svelte";
  import { GRID_LINE_DISTANCE } from "../../util/grid.js";
  import { SCALE } from "../../util/scale.js";

  const {
    rooms,
    furniture,
    onSelectRoom,
    selectedRoomId,
    onSelectFurniture,
    selectedFurnitureId,
    onDeselect,
    onMoveRoom,
    onMoveFurniture,
    onDeleteRoom,
    onDeleteFurniture,
  } = $props();

  function handleFloorClick(event) {
    if (event.target === event.currentTarget) {
      onDeselect();
    }
  }
</script>

<div
  class="floorplan"
  role="application"
  style="background-size: {GRID_LINE_DISTANCE * SCALE}px {GRID_LINE_DISTANCE * SCALE}px"
  onpointerdown={handleFloorClick}
>
  {#each rooms as room (room.id)}
    <Room
      {room}
      isSelected={room.id === selectedRoomId}
      onSelect={onSelectRoom}
      onMove={onMoveRoom}
      onDelete={onDeleteRoom}
    />
  {/each}

  {#each furniture as item (item.id)}
    <Furniture
      {item}
      isSelected={item.id === selectedFurnitureId}
      onSelect={onSelectFurniture}
      onMove={onMoveFurniture}
      onDelete={onDeleteFurniture}
    />
  {/each}
</div>
