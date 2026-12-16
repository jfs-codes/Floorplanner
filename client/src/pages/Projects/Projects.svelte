<script>
  import { onMount } from "svelte";
  import { navigate } from "svelte-routing";
  import toast from "svelte-french-toast";
  import { fetchGet } from "../../util/fetch.js";
  import Header from "../../components/Header/Header.svelte";
  import ProjectList from "../../components/ProjectList/ProjectList.svelte";

  let userId = $state(null);

  onMount(async () => {
    const result = await fetchGet("/api/auth/session");

    if (!result.data) {
      toast.error(result.errorMessage);
      navigate("/login");
    } else {
      userId = result.data.id;
    }
  });

  function newProject() {
    location.href = "/";
  }
</script>

<Header showLogo={true} />

<div class="page">
  <div class="page-heading">
    <h1>My projects</h1>

    <button class="button" onclick={newProject}>New project</button>
  </div>

  <ProjectList {userId} />
</div>
