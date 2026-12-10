<script>
  import "../../assets/css/floorplan.css";
  import Room from "../Room/Room.svelte";
  import Furniture from "../Furniture/Furniture.svelte";

  const { rooms, furniture, onMoveRoom, onMoveFurniture } = $props();
</script>

<div class="floorplan">
  {#each rooms as room (room.id)}
    <Room {room} onMove={onMoveRoom} />
  {/each}

  {#each furniture as item (item.id)}
    <Furniture {item} onMove={onMoveFurniture} />
  {/each}
</div>
