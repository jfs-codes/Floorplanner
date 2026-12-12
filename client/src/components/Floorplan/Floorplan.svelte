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
    onMoveRoom,
    onMoveFurniture,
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
      
      console.log(panX, panY);
    }
  }

  function stopPan() {
    isPanning = false;
  }
</script>

<div
  class="floorplan"
  role="application"
  style="background-size: {GRID_LINE_DISTANCE * SCALE}px {GRID_LINE_DISTANCE * SCALE}px"
  onpointerdown={startPan}
  onpointermove={pan}
  onpointerup={stopPan}
>
  {#each rooms as room (room.id)}
    <Room {room} isSelected={room.id === selectedRoomId} onSelect={onSelectRoom} onMove={onMoveRoom} />
  {/each}

  {#each furniture as item (item.id)}
    <Furniture
      {item}
      isSelected={item.id === selectedFurnitureId}
      onSelect={onSelectFurniture}
      onMove={onMoveFurniture}
    />
  {/each}
</div>
