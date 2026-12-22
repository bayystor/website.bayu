/* ==============================
   Bx8¿? WEB HUB - SCRIPT
   CREATED BY BAYY OFFICIAL
============================== */

const welcomePage = document.getElementById("welcomePage");
const enterWebsite = document.getElementById("enterWebsite");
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

const profileButton = document.getElementById("profileButton");
const randomMoodButton = document.getElementById("randomMoodButton");
const funMessage = document.getElementById("funMessage");

let welcomeTimer;
let visitorCounted = false;


// MENU ITEMS
const menuItems = document.querySelectorAll(".glass-menu-item");
const actionCards = document.querySelectorAll(".action-card");


// PAGE SECTIONS
const sections = {
    dashboard: document.getElementById("dashboardSection"),
    tools: document.getElementById("toolsSection"),
    fun: document.getElementById("funSection"),
    profile: document.getElementById("profileSection"),
    react: document.getElementById("reactSection"),
    vote: document.getElementById("voteSection"),
    api: document.getElementById("apiSection"),
    settings: document.getElementById("settingsSection")
};


// PAGE TITLES
const titles = {
    dashboard: "Dashboard",
    tools: "Tools Center",
    fun: "Fun Zone",
    profile: "My Profile",
    react: "React Tools",
    vote: "Vote Tools",
    api: "API Manager",
    settings: "Settings"
};


// SHOW DASHBOARD
function showDashboard() {

    if (welcomeTimer) {
        clearTimeout(welcomeTimer);
    }

    if (!welcomePage.classList.contains("hidden")) {

        welcomePage.classList.add("welcome-leaving");

        setTimeout(() => {
            welcomePage.classList.add("hidden");
        }, 420);
    }

    dashboardPage.classList.remove("hidden");

    userName.textContent = "Bayy Official";

    if (!visitorCounted) {
        updateVisitors();
        visitorCounted = true;
    }
}


// WELCOME TIMER
welcomeTimer = setTimeout(showDashboard, 3200);

enterWebsite.addEventListener("click", showDashboard);


// OPEN PAGE
function openPage(page) {

    if (!sections[page]) return;

    Object.values(sections).forEach(section => {
        if (section) {
            section.classList.add("hidden");
        }
    });

    sections[page].classList.remove("hidden");

    menuItems.forEach(item => {
        item.classList.toggle(
            "active",
            item.dataset.page === page
        );
    });

    pageTitle.textContent = titles[page] || "Dashboard";

    addActivity(
        "Page Opened",
        "You opened " + pageTitle.textContent
    );

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// MENU NAVIGATION
menuItems.forEach(item => {

    item.addEventListener("click", () => {

        openPage(item.dataset.page);

        closeGlassMenu();

    });

});


// ACTION CARDS
actionCards.forEach(card => {

    const go = () => {
        openPage(card.dataset.page);
    };

    card.addEventListener("click", go);

    card.addEventListener("keydown", event => {

        if (
            event.key === "Enter" ||
            event.key === " "
        ) {

            event.preventDefault();

            go();

        }

    });

});


// PROFILE BUTTON
if (profileButton) {

    profileButton.addEventListener("click", () => {

        openPage("profile");

    });

}


// THEME SYSTEM
function applyTheme(theme, logChange = false) {

    const light = theme === "light";

    document.body.classList.toggle(
        "light-mode",
        light
    );

    themeToggle.setAttribute(
        "aria-checked",
        String(light)
    );

    themeToggle.title = light
        ? "Switch to Dark Mode"
        : "Switch to Light Mode";

    localStorage.setItem(
        "hprv_theme",
        light ? "light" : "dark"
    );

    if (logChange) {

        addActivity(
            "Theme Changed",
            "Theme changed to " +
            (light ? "Light Mode" : "Dark Mode")
        );

    }

}


// TOGGLE THEME
function toggleTheme() {

    const lightNow =
        document.body.classList.contains("light-mode");

    applyTheme(
        lightNow ? "dark" : "light",
        true
    );

}


// THEME EVENTS
themeToggle.addEventListener("click", toggleTheme);

if (settingsThemeToggle) {

    settingsThemeToggle.addEventListener(
        "click",
        toggleTheme
    );

}

applyTheme(
    localStorage.getItem("hprv_theme") || "dark"
);


// MUSIC PLAYER
musicToggle.addEventListener("click", async () => {

    if (backgroundMusic.paused) {

        try {

            await backgroundMusic.play();

            musicDisc.classList.add("playing");

            musicToggle.textContent = "❚❚";

            musicStatus.textContent = "Now Playing";

            addActivity(
                "Music Started",
                "DJ Amnesia is now playing"
            );

        } catch (error) {

            musicStatus.textContent = "Audio unavailable";

            console.error("Music error:", error);

        }

    } else {

        backgroundMusic.pause();

        musicDisc.classList.remove("playing");

        musicToggle.textContent = "▶";

        musicStatus.textContent = "Paused";

        addActivity(
            "Music Paused",
            "DJ Amnesia playback paused"
        );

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

    // Counter demo tersimpan di browser/perangkat ini.
    // Ini bukan statistik pengunjung global.

    let visitors = Number(
        localStorage.getItem("hprv_visitors") || 0
    );

    visitors++;

    localStorage.setItem(
        "hprv_visitors",
        String(visitors)
    );

    document.getElementById("visitorCount").textContent =
        visitors.toLocaleString("id-ID");

}


// FEATURE STATISTICS
function updateFeatureStats() {

    const totalFeatures =
        document.querySelectorAll("[data-feature]").length;

    const totalCategories =
        document.querySelectorAll("[data-category]").length;

    document.getElementById("featureCount").textContent =
        totalFeatures.toLocaleString("id-ID");

    document.getElementById("categoryCount").textContent =
        totalCategories.toLocaleString("id-ID");

}

updateFeatureStats();


// ACTIVITY SYSTEM
function addActivity(title, description) {

    const activityList =
        document.getElementById("activityList");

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

        activityList.removeChild(
            activityList.lastElementChild
        );

    }

}


// FUN ZONE MESSAGES
const funMessages = [

    "Jangan lupa istirahat sebentar. Kamu sudah berusaha hari ini!",

    "Satu langkah kecil tetap membawa kamu lebih dekat ke tujuan.",

    "Semangat terus! Hal baik butuh proses.",

    "Hari ini kesempatan baru untuk mencoba sesuatu yang keren.",

    "Tetap jadi diri sendiri dan terus berkembang!",

    "Kalau belum berhasil, berarti masih ada kesempatan belajar."

];


// RANDOM MOOD
if (randomMoodButton) {

    randomMoodButton.addEventListener("click", () => {

        const message =
            funMessages[
                Math.floor(Math.random() * funMessages.length)
            ];

        funMessage.textContent = message;

        addActivity(
            "Fun Zone",
            "Kamu mengacak Random Mood."
        );

    });

}


// CLOSE GLASS MENU
function closeGlassMenu() {

    glassMenu.classList.remove("open");

    glassMenuTrigger.setAttribute(
        "aria-expanded",
        "false"
    );

}


// GLASS MENU TOGGLE
glassMenuTrigger.addEventListener("click", () => {

    const open = glassMenu.classList.toggle("open");

    glassMenuTrigger.setAttribute(
        "aria-expanded",
        String(open)
    );

});


// CLOSE MENU WHEN CLICK OUTSIDE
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
    "%c Bx8¿? WEB HUB ",
    "background:#ff304f;color:white;font-weight:bold;padding:10px"
);

console.log("Created by Bayy Official");

console.log("System initialized successfully");
