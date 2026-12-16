<script>
  import "../../assets/css/floorplan.css";
  import { GRID_LINE_DISTANCE } from "../../util/grid.js";
  import { SCALE } from "../../util/scale.js";
  import { socket } from "../../util/socket.js";
  import { cursors } from "../../stores/cursorsStore.js";
  import Room from "../Room/Room.svelte";
  import Furniture from "../Furniture/Furniture.svelte";

  const {
    rooms,
    furniture,
    isSnapping,
    projectId,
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

  let zoom = $state(1);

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

  function sendCursor(event) {
    socket.emit("client-moves-cursor", {
      projectId,
      x: (event.clientX - panX) / (SCALE * zoom),
      y: (event.clientY - panY) / (SCALE * zoom),
    });
  }

  function handlePointerMove(event) {
    pan(event);
    sendCursor(event);
  }

  function handleWheel(event) {
    if (event.ctrlKey) {
      event.preventDefault();
      if (event.deltaY < 0) {
        zoomIn();
      } else {
        zoomOut();
      }
    }
  }

  function zoomIn() {
    if (zoom < 3) {
      zoom += 0.1;
    }
  }

  function zoomOut() {
    if (zoom > 0.3) {
      zoom -= 0.1;
    }
  }
</script>

<div
  class="floorplan"
  class:panning={isPanning}
  role="application"
  style="background-size: {GRID_LINE_DISTANCE * SCALE * zoom}px {GRID_LINE_DISTANCE *
    SCALE *
    zoom}px; background-position: {panX}px {panY}px;"
  onpointerdown={startPan}
  onpointermove={handlePointerMove}
  onpointerup={stopPan}
  onwheel={handleWheel}
>
  <div style="transform: translate({panX}px, {panY}px);">
    {#each rooms as room (room.id)}
      <Room
        {room}
        scale={SCALE * zoom}
        {isSnapping}
        isSelected={room.id === selectedRoomId}
        onSelect={onSelectRoom}
        onMove={onMoveRoom}
      />
    {/each}

    {#each furniture as item (item.id)}
      <Furniture
        {item}
        scale={SCALE * zoom}
        {isSnapping}
        isSelected={item.id === selectedFurnitureId}
        onSelect={onSelectFurniture}
        onMove={onMoveFurniture}
      />
    {/each}

    {#each $cursors as cursor (cursor.socketId)}
      <div class="cursor" style="left: {cursor.x * SCALE * zoom}px; top: {cursor.y * SCALE * zoom}px;">
        <img src="/icons/mouse-pointer-2.svg" alt="" />
        <span style="background-color: var(--cursor-{cursor.userId % 6});">{cursor.email}</span>
      </div>
    {/each}
  </div>
  <script>
    import "../../assets/css/floorplan.css";
    import { GRID_LINE_DISTANCE } from "../../util/grid.js";
    import { SCALE } from "../../util/scale.js";
    import { socket } from "../../util/socket.js";
    import { cursors } from "../../stores/cursorsStore.js";
    import Room from "../Room/Room.svelte";
    import Furniture from "../Furniture/Furniture.svelte";

    const {
      rooms,
      furniture,
      isSnapping,
      projectId,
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

    let zoom = $state(1);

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

    function sendCursor(event) {
      socket.emit("client-moves-cursor", {
        projectId,
        x: (event.clientX - panX) / (SCALE * zoom),
        y: (event.clientY - panY) / (SCALE * zoom),
      });
    }

    function handlePointerMove(event) {
      pan(event);
      sendCursor(event);
    }

    function handleWheel(event) {
      if (event.ctrlKey) {
        event.preventDefault();
        if (event.deltaY < 0) {
          zoomIn();
        } else {
          zoomOut();
        }
      }
    }

    function zoomIn() {
      if (zoom < 3) {
        zoom += 0.1;
      }
    }

    function zoomOut() {
      if (zoom > 0.3) {
        zoom -= 0.1;
      }
    }
  </script>

  <div
    class="floorplan"
    class:panning={isPanning}
    role="application"
    style="background-size: {GRID_LINE_DISTANCE * SCALE * zoom}px {GRID_LINE_DISTANCE *
      SCALE *
      zoom}px; background-position: {panX}px {panY}px;"
    onpointerdown={startPan}
    onpointermove={handlePointerMove}
    onpointerup={stopPan}
    onwheel={handleWheel}
  >
    <div style="transform: translate({panX}px, {panY}px);">
      {#each rooms as room (room.id)}
        <Room
          {room}
          scale={SCALE * zoom}
          {isSnapping}
          isSelected={room.id === selectedRoomId}
          onSelect={onSelectRoom}
          onMove={onMoveRoom}
        />
      {/each}

      {#each furniture as item (item.id)}
        <Furniture
          {item}
          scale={SCALE * zoom}
          {isSnapping}
          isSelected={item.id === selectedFurnitureId}
          onSelect={onSelectFurniture}
          onMove={onMoveFurniture}
        />
      {/each}

      {#each $cursors as cursor (cursor.socketId)}
        <div class="cursor" style="left: {cursor.x * SCALE * zoom}px; top: {cursor.y * SCALE * zoom}px;">
          <img src="/icons/mouse-pointer-2.svg" alt="" />
          <span style="background-color: var(--cursor-{cursor.userId % 6});">{cursor.email}</span>
        </div>
      {/each}
    </div>

    <div class="zoom-controls">
      <button onclick={zoomOut}>-</button>
      <span>{Math.round(zoom * 100)}%</span>
      <button onclick={zoomIn}>+</button>
    </div>
    
  </div>
</div>
