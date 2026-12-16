<script>
  import { navigate } from "svelte-routing";
  import "../../assets/css/header.css";
  import { fetchPost } from "../../util/fetch.js";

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

<div class="header">
  <button onclick={projects}>My projects</button>
  <button onclick={account}>Account</button>
  <button onclick={logout}>Log out</button>
</div>
