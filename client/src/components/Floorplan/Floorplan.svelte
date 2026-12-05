<script>
  import "../../assets/css/floorplan.css";
  import Room from "../Room/Room.svelte";

  const { rooms } = $props();
</script>

<div class="floorplan">
  {#each rooms as room (room.id)}
    <Room room={room} />
  {/each}
</div>
