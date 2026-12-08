<script>
  import "../../assets/css/floorplan.css";
  import Room from "../Room/Room.svelte";
  import Furniture from "../Furniture/Furniture.svelte";

  const { rooms, furniture, onMoveRoom } = $props();
</script>

<div class="floorplan">
  {#each rooms as room (room.id)}
    <Room room={room} onMove={onMoveRoom} />
  {/each}

  {#each furniture as item (item.id)}
    <Furniture {item} />
  {/each}
</div>
