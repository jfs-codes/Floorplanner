<script>
  import { navigate } from "svelte-routing";
  import { onMount } from "svelte";
  import "../../assets/css/header.css";
  import { fetchGet, fetchPost } from "../../util/fetch.js";

  const { showLogo } = $props();

  let isLoggedIn = $state(false);

  onMount(async () => {
    const result = await fetchGet("/api/auth/session");

    if (result.data) {
      isLoggedIn = true;
    }
  });

  async function logout() {
    await fetchPost("/api/auth/logout");
    location.href = "/login";
  }

  function account() {
    navigate("/account");
  }

  function projects() {
    navigate("/projects");
  }
</script>

{#if showLogo}
  <a href="/" class="logo"><img src="/favicon.png" alt="" />Floorplanner</a>
{/if}

{#if isLoggedIn}
  <div class="header">
    <button onclick={projects}>My projects</button>
    <button onclick={account}>Account</button>
    <button onclick={logout}>Log out</button>
  </div>
{/if}
