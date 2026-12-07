import "./scss/styles.scss";

import { loadPage } from "./model/model.js";

function changeRoute() {
    const currentRoute = window.location.hash.replace("#", "");

    const pageID = currentRoute || "home";

    loadPage(pageID);
}

function initApp() {
    if (!window.location.hash) {
        window.location.hash = "home";
    }

    window.addEventListener("hashchange", changeRoute);

    changeRoute();
}

initApp();
