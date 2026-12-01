<script>
  import { Router, Route } from "svelte-routing";
  import { Toaster } from "svelte-french-toast";
  import Home from "./pages/Home/Home.svelte";
  import Auth from "./pages/Auth/Auth.svelte";
  import Dashboard from "./pages/Dashboard/Dashboard.svelte";

  const url = "";
</script>

<Router {url}>
  <Toaster position="bottom-right" />

  <div>
    <Route path="/"><Home /></Route>
    <Route path="/login"><Auth /></Route>
    <Route path="/dashboard"><Dashboard /></Route>
  </div>
</Router>
