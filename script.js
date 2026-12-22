
/* ==============================
   Bx8¿? WEB TOOLS - SCRIPT
   CREATED BY Bx8¿?
============================== */

// ELEMENTS
// Nama dashboardRoot dipakai agar tidak bentrok
// dengan variabel dashboardPage di index.html.
const dashboardRoot = document.getElementById("dashboardPage");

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

// PROFILE
if (userName) userName.textContent = "Bx8¿?";

updateVisitors();

// MENU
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
        if (section) section.classList.add("hidden");
    });

    sections[page].classList.remove("hidden");

    menuItems.forEach(item => {
        item.classList.toggle("active", item.dataset.page === page);
    });

    if (pageTitle) {
        pageTitle.textContent = titles[page] || "Dashboard";
    }

    addActivity("Page Opened", "You opened " + (titles[page] || "Dashboard"));
}

// MENU ITEM EVENTS
menuItems.forEach(item => {
    item.addEventListener("click", () => {
        openPage(item.dataset.page);
        closeGlassMenu();
    });
});

// QUICK ACTION EVENTS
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

// THEME SYSTEM
function applyTheme(theme, logChange = false) {
    const light = theme === "light";

    document.body.classList.toggle("light-mode", light);

    if (themeToggle) {
        themeToggle.setAttribute("aria-checked", String(light));
        themeToggle.title = light
            ? "Switch to Dark Mode"
            : "Switch to Light Mode";
    }

    localStorage.setItem("bx8_theme", light ? "light" : "dark");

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

if (themeToggle) {
    themeToggle.addEventListener("click", toggleTheme);
}

if (settingsThemeToggle) {
    settingsThemeToggle.addEventListener("click", toggleTheme);
}

// Migrate old theme preference if available
const savedTheme =
    localStorage.getItem("bx8_theme") ||
    localStorage.getItem("hprv_theme") ||
    "dark";

applyTheme(savedTheme);

// MUSIC PLAYER
if (musicToggle && backgroundMusic) {
    musicToggle.addEventListener("click", async () => {
        if (backgroundMusic.paused) {
            try {
                await backgroundMusic.play();

                if (musicDisc) musicDisc.classList.add("playing");

                musicToggle.textContent = "❚❚";

                if (musicStatus) {
                    musicStatus.textContent = "Now Playing";
                }

                addActivity("Music Started", "DJ Amnesia is now playing");

            } catch (error) {
                if (musicStatus) {
                    musicStatus.textContent = "Audio unavailable";
                }

                console.error("Music error:", error);
            }

        } else {
            backgroundMusic.pause();

            if (musicDisc) musicDisc.classList.remove("playing");

            musicToggle.textContent = "▶";

            if (musicStatus) {
                musicStatus.textContent = "Paused";
            }

            addActivity("Music Paused", "DJ Amnesia playback paused");
        }
    });

    backgroundMusic.addEventListener("ended", () => {
        if (musicDisc) musicDisc.classList.remove("playing");

        musicToggle.textContent = "▶";

        if (musicStatus) {
            musicStatus.textContent = "Ready to play";
        }
    });
}

// VISITOR COUNTER
function updateVisitors() {
    let visitors = Number(
        localStorage.getItem("bx8_visitors") ||
        localStorage.getItem("hprv_visitors") ||
        0
    );

    visitors++;

    localStorage.setItem("bx8_visitors", String(visitors));

    const visitorCount = document.getElementById("visitorCount");

    if (visitorCount) {
        visitorCount.textContent = visitors.toLocaleString("id-ID");
    }
}

// FEATURE STATISTICS
function updateFeatureStats() {
    const totalFeatures = document.querySelectorAll("[data-feature]").length;
    const totalCategories = document.querySelectorAll("[data-category]").length;

    const featureCount = document.getElementById("featureCount");
    const categoryCount = document.getElementById("categoryCount");

    if (featureCount) {
        featureCount.textContent = totalFeatures.toLocaleString("id-ID");
    }

    if (categoryCount) {
        categoryCount.textContent = totalCategories.toLocaleString("id-ID");
    }
}

updateFeatureStats();

// ACTIVITY LOG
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

// FLOATING GLASS MENU
function closeGlassMenu() {
    if (!glassMenu || !glassMenuTrigger) return;

    glassMenu.classList.remove("open");
    glassMenuTrigger.setAttribute("aria-expanded", "false");
}

if (glassMenu && glassMenuTrigger) {
    glassMenuTrigger.addEventListener("click", () => {
        const open = glassMenu.classList.toggle("open");

        glassMenuTrigger.setAttribute("aria-expanded", String(open));
    });

    document.addEventListener("click", event => {
        if (!glassMenu.contains(event.target)) {
            closeGlassMenu();
        }
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeGlassMenu();
        }
    });
}

// CONSOLE
console.log(
    "%c Bx8¿? WEB TOOLS ",
    "background:#ff304f;color:white;font-weight:bold;padding:10px"
);

console.log("Created by Bx8¿?");
console.log("System initialized successfully");
