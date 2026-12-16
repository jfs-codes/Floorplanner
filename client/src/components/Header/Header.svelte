<script>
  import { navigate } from "svelte-routing";
  import "../../assets/css/header.css";
  import { fetchPost } from "../../util/fetch.js";

  const { isLoggedIn } = $props();

  async function logout() {
    await fetchPost("/api/auth/logout");
    location.href = "/";
  }

  function login() {
    navigate("/login");
  }

  function account(){
    navigate("/account");
  }
</script>

<div class="header">
  {#if isLoggedIn}
    <button onclick={logout}>Log out</button>
    <button onclick={account}>Account</button>
  {:else}
    <button onclick={login}>Log in</button>
  {/if}
</div>
