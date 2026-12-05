<script>
  import { Router, Route } from "svelte-routing";
  import { Toaster } from "svelte-french-toast";
  import Editor from "./pages/Editor/Editor.svelte";
  import Auth from "./pages/Auth/Auth.svelte";

  const url = "";
</script>

<Router {url}>
  <Toaster position="bottom-right" />

  <div>
    <Route path="/"><Editor /></Route>
    <Route path="/login"><Auth /></Route>
    <Route path="/projects/:projectId" let:params><Editor projectId={params.projectId} /></Route>
  </div>
</Router>
