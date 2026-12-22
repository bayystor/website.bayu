
/* ==============================
   HPRV DASHBOARD
   CREATED BY BAYY
============================== */

// ELEMENTS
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


// ==============================
// LOGIN DEMO
// ==============================

googleLogin.addEventListener("click", () => {
    localStorage.setItem("hprv_login", "true");

    loginPage.classList.add("hidden");
    dashboardPage.classList.remove("hidden");

    userName.textContent = "Bayy";

    addActivity("Login Berhasil", "Welcome to HPRV Dashboard");

    updateVisitors();
});


// AUTO LOGIN
if (localStorage.getItem("hprv_login") === "true") {
    loginPage.classList.add("hidden");
    dashboardPage.classList.remove("hidden");

    userName.textContent = "Bayy";
}


// ==============================
// LOGOUT
// ==============================

if (logoutButton) {
    logoutButton.addEventListener("click", () => {
        localStorage.removeItem("hprv_login");

        dashboardPage.classList.add("hidden");
        loginPage.classList.remove("hidden");
    });
}


// ==============================
// NAVIGATION
// ==============================

const menuItems = document.querySelectorAll(".menu-item");
const actionCards = document.querySelectorAll(".action-card");

const sections = {
    dashboard: document.getElementById("dashboardSection"),
    react: document.getElementById("reactSection"),
    vote: document.getElementById("voteSection"),
    api: document.getElementById("apiSection"),
    settings: document.getElementById("settingsSection")
};

function openPage(page) {
    Object.values(sections).forEach(section => {
        section.classList.add("hidden");
    });

    if (sections[page]) {
        sections[page].classList.remove("hidden");
    }

    menuItems.forEach(item => {
        item.classList.remove("active");

        if (item.dataset.page === page) {
            item.classList.add("active");
        }
    });

    const titles = {
        dashboard: "Dashboard",
        react: "React Tools",
        vote: "Vote Tools",
        api: "API Manager",
        settings: "Settings"
    };

    pageTitle.textContent = titles[page] || "Dashboard";

    addActivity(
        "Page Opened",
        "You opened " + pageTitle.textContent
    );
}

menuItems.forEach(item => {
    item.addEventListener("click", () => {
        openPage(item.dataset.page);
    });
});

actionCards.forEach(card => {
    card.addEventListener("click", () => {
        openPage(card.dataset.page);
    });
});


// ==============================
// DARK / LIGHT MODE
// ==============================

function applyTheme(theme) {
    if (theme === "light") {
        document.body.classList.add("light-mode");
        themeToggle.textContent = "☾";
    } else {
        document.body.classList.remove("light-mode");
        themeToggle.textContent = "☀";
    }

    localStorage.setItem("hprv_theme", theme);
}

function toggleTheme() {
    const isLight = document.body.classList.contains("light-mode");

    applyTheme(isLight ? "dark" : "light");

    addActivity(
        "Theme Changed",
        "Theme changed to " + (isLight ? "Dark Mode" : "Light Mode")
    );
}

themeToggle.addEventListener("click", toggleTheme);

if (settingsThemeToggle) {
    settingsThemeToggle.addEventListener("click", toggleTheme);
}

// LOAD SAVED THEME
const savedTheme = localStorage.getItem("hprv_theme") || "dark";

applyTheme(savedTheme);


// ==============================
// MUSIC PLAYER
// ==============================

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

backgroundMusic.addEventListener("ended", () => {
    musicDisc.classList.remove("playing");
    musicToggle.textContent = "▶";
    musicStatus.textContent = "Ready to play";
});


// ==============================
// VISITOR COUNTER DEMO
// ==============================

function updateVisitors() {
    let visitors = Number(
        localStorage.getItem("hprv_visitors") || 0
    );

    visitors++;

    localStorage.setItem(
        "hprv_visitors",
        visitors
    );

    document.getElementById("visitorCount").textContent =
        visitors.toLocaleString("id-ID");
}

if (localStorage.getItem("hprv_login") === "true") {
    updateVisitors();
}


// ==============================
// ACTIVITY LOG
// ==============================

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

    content.appendChild(heading);
    content.appendChild(text);

    item.appendChild(dot);
    item.appendChild(content);

    activityList.prepend(item);

    // MAX 8 ACTIVITY
    while (activityList.children.length > 8) {
        activityList.removeChild(
            activityList.lastElementChild
        );
    }
}


/* ================================
   HPRV LIQUID GLASS MENU
================================ */

const glassMenu = document.getElementById("glassMenu");
const glassMenuTrigger = document.getElementById("glassMenuTrigger");

glassMenuTrigger.addEventListener("click", () => {
    glassMenu.classList.toggle("open");
});

// NAVIGATION
document.querySelectorAll(".glass-menu-item").forEach(item => {

    item.addEventListener("click", () => {

        const page = item.dataset.page;

        if (typeof openPage === "function") {
            openPage(page);
        }

        document.querySelectorAll(".glass-menu-item").forEach(button => {
            button.classList.remove("active");
        });

        item.classList.add("active");

        // Close popup after selecting a page
        glassMenu.classList.remove("open");
    });

});



// ==============================
// INITIALIZE
// ==============================

console.log(
    "%c HPRV DASHBOARD ",
    "background:#ff304f;color:white;font-weight:bold;padding:10px"
);

console.log("Created by Bayy Official");
console.log("System initialized successfully");
