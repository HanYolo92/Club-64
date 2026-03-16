import * as Dashboard from "./pages/dashboard.js";
import * as Members from "./pages/members.js";
import * as Events from "./pages/events.js";
import * as Finances from "./pages/finances.js";
import * as Polls from "./pages/polls.js";
import * as Gallery from "./pages/gallery.js";
import * as Settings from "./pages/settings.js";

const routes = {
  "/": Dashboard, "/members": Members, "/events": Events,
  "/finances": Finances, "/polls": Polls, "/gallery": Gallery, "/settings": Settings,
};

export function router(){
  const render = async () => {
    const path = location.hash.replace("#","") || "/";
    const mod = routes[path] || Dashboard;
    const el = document.getElementById("app");
    el.innerHTML = await mod.view();
    if (mod.afterRender) await mod.afterRender();
    // Tab active state
    document.querySelectorAll("a[data-link]").forEach(a =>
      a.classList.toggle("active", a.getAttribute("href") === "#"+path)
    );
  };
  window.addEventListener("hashchange", render);
  document.addEventListener("click", (e)=>{
    const a = e.target.closest("a[data-link]");
    if(a){ e.preventDefault(); location.hash = a.getAttribute("href"); }
  });
  render();
}
