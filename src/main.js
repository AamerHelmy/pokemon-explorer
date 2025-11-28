import "./style.css";
import { Home } from "./pages/Home.js";
import { PokemonDetailsPage } from "./pages/PokemonDetailsPage.js";
import { router } from "./lib/router.js";

const app = document.getElementById("app");

async function renderApp() {
    app.innerHTML = '';
    const path = window.location.pathname;

    let page;
    if (path === '/pokemon') {
        page = await PokemonDetailsPage();
    } else {
        page = await Home();
    }

    app.appendChild(page);
}

// Handle navigation events
window.addEventListener('navigate', (e) => {
    router.navigate(e.detail);
});

window.addEventListener('popstate', renderApp);

// Initial render
renderApp();