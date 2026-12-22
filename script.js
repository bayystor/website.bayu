/* ==============================
   HPRV WEB TOOLS - SCRIPT
   CREATED BY BAYY
============================== */

const dashboardPage = document.getElementById("dashboardPage");
const themeToggle = document.getElementById("themeToggle");
const settingsThemeToggle = document.getElementById("settingsThemeToggle");
const musicToggle = document.getElementById("musicToggle");
const backgroundMusic = document.getElementById("backgroundMusic");
const musicDisc = document.getElementById("musicDisc");
const musicStatus = document.getElementById("musicStatus");
const userName = document.getElementById("userName");
const pageTitle = document.getElementById("pageTitle");
const glassMenu = document.getElementById("glassMenu");
const glassMenuTrigger = document.getElementById("glassMenuTrigger");

userName.textContent = "Bayy";
updateVisitors();

const menuItems = document.querySelectorAll(".glass-menu-item");
const actionCards = document.querySelectorAll(".action-card");
const sections = {
    dashboard: document.getElementById("dashboardSection"),
    react: document.getElementById("reactSection"),
    vote: document.getElementById("voteSection"),
    api: document.getElementById("apiSection"),
    settings: document.getElementById("settingsSection")
};
const titles = { dashboard: "Dashboard", react: "React Tools", vote: "Vote Tools", api: "API Manager", settings: "Settings" };

function openPage(page) {
    if (!sections[page]) return;
    Object.values(sections).forEach(section => section.classList.add("hidden"));
    sections[page].classList.remove("hidden");
    menuItems.forEach(item => item.classList.toggle("active", item.dataset.page === page));
    pageTitle.textContent = titles[page] || "Dashboard";
    addActivity("Page Opened", "You opened " + pageTitle.textContent);
}

menuItems.forEach(item => item.addEventListener("click", () => {
    openPage(item.dataset.page);
    closeGlassMenu();
}));

actionCards.forEach(card => {
    const go = () => openPage(card.dataset.page);
    card.addEventListener("click", go);
    card.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            go();
        }
    });
});

function applyTheme(theme, logChange = false) {
    const light = theme === "light";
    document.body.classList.toggle("light-mode", light);
    themeToggle.setAttribute("aria-checked", String(light));
    themeToggle.title = light ? "Switch to Dark Mode" : "Switch to Light Mode";
    localStorage.setItem("hprv_theme", light ? "light" : "dark");
    if (logChange) addActivity("Theme Changed", "Theme changed to " + (light ? "Light Mode" : "Dark Mode"));
}

function toggleTheme() {
    const lightNow = document.body.classList.contains("light-mode");
    applyTheme(lightNow ? "dark" : "light", true);
}
themeToggle.addEventListener("click", toggleTheme);
if (settingsThemeToggle) settingsThemeToggle.addEventListener("click", toggleTheme);
applyTheme(localStorage.getItem("hprv_theme") || "dark");

musicToggle.addEventListener("click", async () => {
    if (backgroundMusic.paused) {
        try {
            await backgroundMusic.play();
            musicDisc.classList.add("playing");
            musicToggle.textContent = "❚❚";
            musicStatus.textContent = "Now Playing";
            addActivity("Music Started", "DJ Amnesia is now playing");
        } catch (error) {
            musicStatus.textContent = "Audio unavailable";
            console.error("Music error:", error);
        }
    } else {
        backgroundMusic.pause();
        musicDisc.classList.remove("playing");
        musicToggle.textContent = "▶";
        musicStatus.textContent = "Paused";
        addActivity("Music Paused", "DJ Amnesia playback paused");
    }
});
backgroundMusic.addEventListener("ended", () => {
    musicDisc.classList.remove("playing");
    musicToggle.textContent = "▶";
    musicStatus.textContent = "Ready to play";
});

function updateVisitors() {
    // Demo counter: tersimpan di browser/perangkat ini, bukan statistik global.
    let visitors = Number(localStorage.getItem("hprv_visitors") || 0);
    visitors++;
    localStorage.setItem("hprv_visitors", String(visitors));
    document.getElementById("visitorCount").textContent = visitors.toLocaleString("id-ID");
}

function updateFeatureStats() {
    const totalFeatures = document.querySelectorAll("[data-feature]").length;
    const totalCategories = document.querySelectorAll("[data-category]").length;
    document.getElementById("featureCount").textContent = totalFeatures.toLocaleString("id-ID");
    document.getElementById("categoryCount").textContent = totalCategories.toLocaleString("id-ID");
}
updateFeatureStats();

function addActivity(title, description) {
    const activityList = document.getElementById("activityList");
    if (!activityList) return;
    const item = document.createElement("div");
    item.className = "activity-item";
    const dot = document.createElement("span");
    dot.className = "activity-dot";
    const content = document.createElement("div");
    const heading = document.createElement("h4");
    heading.textContent = title;
    const text = document.createElement("p");
    text.textContent = description;
    content.append(heading, text);
    item.append(dot, content);
    activityList.prepend(item);
    while (activityList.children.length > 8) activityList.removeChild(activityList.lastElementChild);
}

function closeGlassMenu() {
    glassMenu.classList.remove("open");
    glassMenuTrigger.setAttribute("aria-expanded", "false");
}
glassMenuTrigger.addEventListener("click", () => {
    const open = glassMenu.classList.toggle("open");
    glassMenuTrigger.setAttribute("aria-expanded", String(open));
});
document.addEventListener("click", event => {
    if (!glassMenu.contains(event.target)) closeGlassMenu();
});
document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeGlassMenu();
});

console.log("%c HPRV WEB TOOLS ", "background:#ff304f;color:white;font-weight:bold;padding:10px");
console.log("Created by Bayy Official");
console.log("System initialized successfully");
