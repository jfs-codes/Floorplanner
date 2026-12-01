<script>
  import { navigate } from "svelte-routing";
  import toast from "svelte-french-toast";
  import { fetchPost } from "../../util/fetch.js";

  const { onFlip } = $props();

  let email = $state("");
  let password = $state("");

  async function login(event) {
    event.preventDefault();

    const result = await fetchPost("/api/auth/login", { email, password });

    if (result.data) {
      navigate("/dashboard");
    } else {
      toast.error(result.errorMessage);
    }
  }
</script>

<form onsubmit={login}>
  <h2>Login</h2>

  <fieldset>
    <label for="login-email">E-mail</label>
    <input
      type="email"
      id="login-email"
      placeholder="example@example.com"
      bind:value={email}
    />

    <label for="login-password">Password</label>
    <input
      type="password"
      id="login-password"
      placeholder="********"
      bind:value={password}
    />

    <button class="button">Log in</button>
  </fieldset>

  <button type="button" class="flip-button" onclick={onFlip}
    >Don't have an account yet? Sign up</button
  >
</form>
