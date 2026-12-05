<script>
  import { onMount } from "svelte";
  import { fetchGet } from "../../util/fetch.js";
  import ProjectList from "../../components/ProjectList/ProjectList.svelte";

  const { projectId } = $props();

  let isLoggedIn = $state(false);
  let rooms = $state([]);

  onMount(async () => {
    const sessionResult = await fetchGet("/api/auth/session");

    if (sessionResult.data) {
      isLoggedIn = true;
    }

    if (projectId) {
      const roomResult = await fetchGet(`/api/projects/${projectId}/rooms`);

      rooms = roomResult.data;
    }
  });
</script>

{#if projectId}
  <h1>Project {projectId}</h1>
{:else}
  <h1>New Project</h1>
{/if}

{#if isLoggedIn}
  <h2>My Projects</h2>
  <ProjectList />
{/if}

<ul>
  {#each rooms as room (room.id)}
    <li>{room.title} ({room.width} x {room.length} cm)</li>
  {/each}
</ul>
