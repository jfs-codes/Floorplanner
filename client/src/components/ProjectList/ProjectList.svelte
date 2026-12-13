<script>
  import { onMount } from "svelte";
  import { fetchGet, fetchDelete, fetchPatch, fetchPost } from "../../util/fetch.js";
  import toast from "svelte-french-toast";

  let projects = $state([]);

  onMount(async () => {
    const result = await fetchGet("/api/projects");

    projects = result.data;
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

<ul>
  {#each projects as project (project.id) }
    <li>
      <button onclick={() => (location.href = `/projects/${project.id}`)}>{project.title}</button>
      <button onclick={() => deleteProject(project.id)}>Delete</button>
    </li>
  {/each}
</ul>
