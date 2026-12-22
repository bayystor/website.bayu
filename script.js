
/* ==============================
   Bx8¿? DASHBOARD - SCRIPT
   CREATED BY BAYY
============================== */

// ELEMENTS
const welcomePage = document.getElementById("welcomePage");
const enterWebsite = document.getElementById("enterWebsite");

const loginPage = document.getElementById("loginPage");
const dashboardPage = document.getElementById("dashboardPage");
const googleLogin = document.getElementById("googleLogin");
const logoutButton = document.getElementById("logoutButton");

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

// WELCOME PAGE
function showWelcome() {
    welcomePage.classList.remove("hidden");
    loginPage.classList.add("hidden");
    dashboardPage.classList.add("hidden");
}

function showLogin() {
    welcomePage.classList.add("hidden");
    loginPage.classList.remove("hidden");
    dashboardPage.classList.add("hidden");
}

function showDashboard() {
    welcomePage.classList.add("hidden");
    loginPage.classList.add("hidden");
    dashboardPage.classList.remove("hidden");

    userName.textContent = "Bayy";
}

// ENTER WEBSITE BUTTON
enterWebsite.addEventListener("click", () => {
    if (localStorage.getItem("hprv_login") === "true") {
        showDashboard();
    } else {
        showLogin();
    }
});

// GOOGLE LOGIN
googleLogin.addEventListener("click", () => {
    localStorage.setItem("hprv_login", "true");

    showDashboard();

    addActivity("Login Berhasil", "Welcome to Bx8¿? Dashboard");

    updateVisitors();
});

// INITIAL PAGE
showWelcome();

if (localStorage.getItem("hprv_login") === "true") {
    updateVisitors();
}

// LOGOUT
if (logoutButton) {
    logoutButton.addEventListener("click", () => {
        localStorage.removeItem("hprv_login");

        closeGlassMenu();

        dashboardPage.classList.add("hidden");
        loginPage.classList.remove("hidden");
        welcomePage.classList.add("hidden");
    });
}

// MENU ITEMS
const menuItems = document.querySelectorAll(".glass-menu-item");
const actionCards = document.querySelectorAll(".action-card");

const sections = {
    dashboard: document.getElementById("dashboardSection"),
    react: document.getElementById("reactSection"),
    vote: document.getElementById("voteSection"),
    api: document.getElementById("apiSection"),
    settings: document.getElementById("settingsSection")
};

const titles = {
    dashboard: "Dashboard",
    react: "React Tools",
    vote: "Vote Tools",
    api: "API Manager",
    settings: "Settings"
};

// OPEN PAGE
function openPage(page) {
    if (!sections[page]) return;

    Object.values(sections).forEach(section => {
        section.classList.add("hidden");
    });

    sections[page].classList.remove("hidden");

    menuItems.forEach(item => {
        item.classList.toggle("active", item.dataset.page === page);
    });

    pageTitle.textContent = titles[page] || "Dashboard";

    addActivity("Page Opened", "You opened " + pageTitle.textContent);
}

// MENU CLICK
menuItems.forEach(item => {
    item.addEventListener("click", () => {
        openPage(item.dataset.page);
        closeGlassMenu();
    });
});

// QUICK ACTIONS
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

// THEME
function applyTheme(theme, logChange = false) {
    const light = theme === "light";

    document.body.classList.toggle("light-mode", light);

    themeToggle.setAttribute("aria-checked", String(light));

    themeToggle.title = light
        ? "Switch to Dark Mode"
        : "Switch to Light Mode";

    localStorage.setItem("hprv_theme", light ? "light" : "dark");

    if (logChange) {
        addActivity(
            "Theme Changed",
            "Theme changed to " + (light ? "Light Mode" : "Dark Mode")
        );
    }
}

function toggleTheme() {
    const lightNow = document.body.classList.contains("light-mode");

    applyTheme(lightNow ? "dark" : "light", true);
}

themeToggle.addEventListener("click", toggleTheme);

if (settingsThemeToggle) {
    settingsThemeToggle.addEventListener("click", toggleTheme);
}

applyTheme(localStorage.getItem("hprv_theme") || "dark");

// MUSIC PLAYER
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

// MUSIC ENDED
backgroundMusic.addEventListener("ended", () => {
    musicDisc.classList.remove("playing");
    musicToggle.textContent = "▶";
    musicStatus.textContent = "Ready to play";
});

// VISITOR COUNTER
function updateVisitors() {
    let visitors = Number(localStorage.getItem("hprv_visitors") || 0);

    visitors++;

    localStorage.setItem("hprv_visitors", String(visitors));

    document.getElementById("visitorCount").textContent =
        visitors.toLocaleString("id-ID");
}

// ACTIVITY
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

    while (activityList.children.length > 8) {
        activityList.removeChild(activityList.lastElementChild);
    }
}

// CLOSE GLASS MENU
function closeGlassMenu() {
    glassMenu.classList.remove("open");

    glassMenuTrigger.setAttribute("aria-expanded", "false");
}

// GLASS MENU TRIGGER
glassMenuTrigger.addEventListener("click", () => {
    const open = glassMenu.classList.toggle("open");

    glassMenuTrigger.setAttribute("aria-expanded", String(open));
});

// CLICK OUTSIDE MENU
document.addEventListener("click", event => {
    if (!glassMenu.contains(event.target)) {
        closeGlassMenu();
    }
});

// ESCAPE KEY
document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeGlassMenu();
    }
});

// CONSOLE
console.log(
    "%c Bx8¿? DASHBOARD ",
    "background:#ff304f;color:white;font-weight:bold;padding:10px"
);

console.log("Created by Bayy Official");
console.log("System initialized successfully");
