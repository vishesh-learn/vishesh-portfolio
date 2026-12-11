import { HashRouter, Route } from "@solidjs/router";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import ProjectPage from "./pages/ProjectPage";

// HashRouter keeps routes working on GitHub Pages without any server rewrites.
export default function App() {
  return (
    <HashRouter root={Layout}>
      <Route path="/" component={Home} />
      <Route path="/projects/:slug" component={ProjectPage} />
      <Route path="*404" component={NotFound} />
    </HashRouter>
  );
}
