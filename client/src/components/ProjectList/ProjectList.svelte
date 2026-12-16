<script>
  import { onMount } from "svelte";
  import toast from "svelte-french-toast";
  import "../../assets/css/project-list.css";
  import { fetchGet, fetchDelete } from "../../util/fetch.js";

  const { userId } = $props();

  let projects = $state([]);

  onMount(async () => {
    const result = await fetchGet("/api/projects");

    if (!result.data) {
      toast.error(result.errorMessage);
    } else {
      projects = result.data;
    }
  });

  async function deleteProject(id) {
    const result = await fetchDelete(`/api/projects/${id}`);

    if (!result.data) {
      toast.error(result.errorMessage);
    } else {
      projects = projects.filter((project) => project.id !== id);
      toast.success("Project deleted");
    }
  }
</script>

<ul class="project-list">
  {#each projects as project (project.id)}
    <li>
      <button class="title-button" onclick={() => (location.href = `/projects/${project.id}`)}>{project.title}</button>
      {#if project.owner_id === userId}
        <button class="delete-button" onclick={() => deleteProject(project.id)}>Delete</button>
        {:else}
        <span class="shared-label">Shared with you</span>
      {/if}
    </li>
  {/each}
</ul>
