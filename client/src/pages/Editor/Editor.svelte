<script>
  import { onMount } from "svelte";
  import { fetchGet } from "../../util/fetch.js";
  import ProjectList from "../../components/ProjectList/ProjectList.svelte";
  import Floorplan from "../../components/Floorplan/Floorplan.svelte";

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

<Floorplan rooms={rooms} />
