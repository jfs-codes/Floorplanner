<script>
  import "../../assets/css/floorplan.css";
  import Room from "../Room/Room.svelte";
  import Furniture from "../Furniture/Furniture.svelte";
  import { GRID_LINE_DISTANCE } from "../../util/grid.js";
  import { SCALE } from "../../util/scale.js";

  const {
    rooms,
    furniture,
    isSnapping,
    onSelectRoom,
    selectedRoomId,
    onSelectFurniture,
    selectedFurnitureId,
    onMoveRoom,
    onMoveFurniture,
    onDeselect,
  } = $props();

  let isPanning = $state(false);
  let startMouseX = 0;
  let startMouseY = 0;

  let panX = $state(0);
  let panY = $state(0);

  let startPanX = 0;
  let startPanY = 0;

  function startPan(event) {
    if (event.target === event.currentTarget) {
      isPanning = true;

      startMouseX = event.clientX;
      startMouseY = event.clientY;
      startPanX = panX;
      startPanY = panY;

      event.currentTarget.setPointerCapture(event.pointerId);
    }
  }

  function pan(event) {
    if (isPanning) {
      panX = startPanX + (event.clientX - startMouseX);
      panY = startPanY + (event.clientY - startMouseY);
    }
  }

  function stopPan() {
    if (isPanning && panX === startPanX && panY === startPanY) {
      onDeselect();
    }
    isPanning = false;
  }
</script>

<div
  class="floorplan"
  class:panning={isPanning}
  role="application"
  style="background-size: {GRID_LINE_DISTANCE * SCALE}px {GRID_LINE_DISTANCE *
    SCALE}px; background-position: {panX}px {panY}px;"
  onpointerdown={startPan}
  onpointermove={pan}
  onpointerup={stopPan}
>
  <div style="transform: translate({panX}px, {panY}px);">
    {#each rooms as room (room.id)}
      <Room {room} {isSnapping} isSelected={room.id === selectedRoomId} onSelect={onSelectRoom} onMove={onMoveRoom} />
    {/each}

    {#each furniture as item (item.id)}
      <Furniture
        {item}
        {isSnapping}
        isSelected={item.id === selectedFurnitureId}
        onSelect={onSelectFurniture}
        onMove={onMoveFurniture}
      />
    {/each}
  </div>
</div>
