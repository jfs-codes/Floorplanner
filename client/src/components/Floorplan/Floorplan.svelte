<script>
  import "../../assets/css/floorplan.css";
  import Room from "../Room/Room.svelte";
  import Furniture from "../Furniture/Furniture.svelte";

  const { rooms, furniture } = $props();
</script>

<div class="floorplan">
  {#each rooms as room (room.id)}
    <Room room={room} />
  {/each}

  {#each furniture as item (item.id)}
    <Furniture {item} />
  {/each}
</div>
