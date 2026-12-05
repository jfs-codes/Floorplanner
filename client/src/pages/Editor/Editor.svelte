<script>
  import { onMount } from "svelte";
  import { navigate } from "svelte-routing";
  import { fetchGet } from "../../util/fetch.js";
  import ProjectList from "../../components/ProjectList/ProjectList.svelte";

  const { projectId } = $props();

  let isLoggedIn = $state(false);

  onMount(async () => {
    const result = await fetchGet("/api/auth/session");

    if (result.data) {
      isLoggedIn = true;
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
