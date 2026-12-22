/* ==============================
   Bx8¿? WEB HUB - SCRIPT
   CREATED BY BAYY OFFICIAL
============================== */

// ELEMENTS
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
        if (card.dataset.page) {
            openPage(card.dataset.page);
        }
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


/* ==============================
   BX8¿? API FEATURES
   CREATED BY BAYY OFFICIAL
============================== */

// API ELEMENTS
const winkImage = document.getElementById("winkImage");
const winkPreview = document.getElementById("winkPreview");
const winkPreviewBox = document.getElementById("winkPreviewBox");
const winkMode = document.getElementById("winkMode");
const winkEnhanceButton = document.getElementById("winkEnhanceButton");
const winkStatus = document.getElementById("winkStatus");
const winkResult = document.getElementById("winkResult");
const winkResultBox = document.getElementById("winkResultBox");
const winkDownload = document.getElementById("winkDownload");

const fakeFFNickname = document.getElementById("fakeFFNickname");
const fakeFFButton = document.getElementById("fakeFFButton");
const fakeFFStatus = document.getElementById("fakeFFStatus");
const fakeFFResult = document.getElementById("fakeFFResult");
const fakeFFResultBox = document.getElementById("fakeFFResultBox");
const fakeFFDownload = document.getElementById("fakeFFDownload");

// OBJECT URL STORAGE
let winkPreviewURL = null;
let winkResultURL = null;
let fakeFFResultURL = null;

// FIND IMAGE URL IN API RESPONSE
function findImageURL(data) {
    if (!data || typeof data !== "object") {
        return null;
    }

    const possibleKeys = [
        "url",
        "image",
        "result",
        "output",
        "imageUrl",
        "image_url",
        "download",
        "link"
    ];

    for (const key of possibleKeys) {
        const value = data[key];

        if (
            typeof value === "string" &&
            (
                value.startsWith("https://") ||
                value.startsWith("http://") ||
                value.startsWith("data:image/")
            )
        ) {
            return value;
        }
    }

    for (const key of [
        "data",
        "result",
        "output",
        "response"
    ]) {
        if (
            data[key] &&
            typeof data[key] === "object"
        ) {
            const found = findImageURL(data[key]);

            if (found) return found;
        }
    }

    return null;
}

// GET IMAGE RESULT
async function getImageResult(response) {
    const contentType =
        response.headers.get("content-type") || "";

    if (!response.ok) {
        throw new Error(
            "Server API memberikan status " + response.status
        );
    }

    if (contentType.includes("image/")) {
        const blob = await response.blob();

        return URL.createObjectURL(blob);
    }

    const data = await response.json();
    const imageURL = findImageURL(data);

    if (!imageURL) {
        throw new Error(
            "URL gambar tidak ditemukan pada respons API."
        );
    }

    return imageURL;
}

// DOWNLOAD IMAGE
async function downloadImage(url, filename) {
    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Download gagal.");
        }

        const blob = await response.blob();
        const objectURL = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = objectURL;
        link.download = filename;

        document.body.appendChild(link);
        link.click();
        link.remove();

        setTimeout(() => {
            URL.revokeObjectURL(objectURL);
        }, 3000);

    } catch (error) {
        console.error("Download error:", error);

        // Fallback: open image in a new tab
        window.open(url, "_blank", "noopener");
    }
}


/* ==============================
   HD IMAGE ENHANCER
   IMG402 + WINK API
============================== */

// IMAGE PREVIEW
if (winkImage) {
    winkImage.addEventListener("change", () => {
        const file = winkImage.files[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            winkStatus.textContent =
                "File harus berupa gambar.";

            winkImage.value = "";
            return;
        }

        if (file.size > 10 * 1024 * 1024) {
            winkStatus.textContent =
                "Ukuran gambar maksimal 10 MB.";

            winkImage.value = "";
            return;
        }

        if (winkPreviewURL) {
            URL.revokeObjectURL(winkPreviewURL);
        }

        winkPreviewURL = URL.createObjectURL(file);

        winkPreview.src = winkPreviewURL;

        winkPreviewBox.classList.remove("hidden");
        winkResultBox.classList.add("hidden");

        winkStatus.textContent =
            "Gambar siap diproses.";
    });
}

// ENHANCE BUTTON
if (winkEnhanceButton) {
    winkEnhanceButton.addEventListener("click", async () => {
        const file = winkImage?.files?.[0];

        if (!file) {
            winkStatus.textContent =
                "Pilih gambar terlebih dahulu.";

            return;
        }

        const mode = winkMode.value;

        winkEnhanceButton.disabled = true;
        winkEnhanceButton.textContent = "Processing...";

        winkStatus.textContent =
            "Mengunggah gambar ke img402...";

        winkResultBox.classList.add("hidden");

        try {
            // STEP 1: UPLOAD IMAGE
            const formData = new FormData();

            formData.append("image", file);

            const uploadResponse = await fetch(
                "https://img402.dev/api/free",
                {
                    method: "POST",
                    body: formData
                }
            );

            if (!uploadResponse.ok) {
                throw new Error(
                    "Upload gagal. Status: " +
                    uploadResponse.status
                );
            }

            const uploadData = await uploadResponse.json();

            if (!uploadData.url) {
                throw new Error(
                    "URL gambar dari server upload tidak ditemukan."
                );
            }

            // STEP 2: SEND IMAGE URL TO WINK
            winkStatus.textContent =
                "Upload berhasil. Memproses gambar...";

            const apiURL =
                "https://api.azbry.com/api/tools/wink" +
                "?url=" + encodeURIComponent(uploadData.url) +
                "&mode=" + encodeURIComponent(mode);

            const response = await fetch(apiURL);

            const resultURL =
                await getImageResult(response);

            // STEP 3: DISPLAY RESULT
            if (winkResultURL?.startsWith("blob:")) {
                URL.revokeObjectURL(winkResultURL);
            }

            winkResultURL = resultURL;

            winkResult.src = resultURL;
            winkDownload.href = resultURL;

            winkResultBox.classList.remove("hidden");

            winkStatus.textContent =
                "Berhasil! Gambar sudah diproses.";

            addActivity(
                "HD Image Enhancer",
                "Gambar berhasil diproses dengan mode " +
                mode.toUpperCase()
            );

        } catch (error) {
            console.error("Wink API error:", error);

            winkStatus.textContent =
                "Gagal: " + error.message +
                " Jika Failed to fetch muncul, periksa koneksi atau izin CORS API.";
        } finally {
            winkEnhanceButton.disabled = false;
            winkEnhanceButton.textContent = "Enhance Image";
        }
    });
}


/* ==============================
   FAKE LOBBY FREE FIRE
   NEXRAY API
============================== */

if (fakeFFButton) {
    fakeFFButton.addEventListener("click", async () => {
        const nickname =
            fakeFFNickname.value.trim();

        if (!nickname) {
            fakeFFStatus.textContent =
                "Masukkan nickname terlebih dahulu.";

            fakeFFNickname.focus();
            return;
        }

        fakeFFButton.disabled = true;
        fakeFFButton.textContent = "Generating...";

        fakeFFStatus.textContent =
            "Sedang membuat gambar Fake Lobby...";

        fakeFFResultBox.classList.add("hidden");

        try {
            const apiURL =
                "https://api.nexray.web.id/maker/fakelobyff" +
                "?nickname=" + encodeURIComponent(nickname);

            // Test API response
            const response = await fetch(apiURL);

            const resultURL =
                await getImageResult(response);

            if (fakeFFResultURL?.startsWith("blob:")) {
                URL.revokeObjectURL(fakeFFResultURL);
            }

            fakeFFResultURL = resultURL;

            fakeFFResult.src = resultURL;

            fakeFFResultBox.classList.remove("hidden");

            fakeFFStatus.textContent =
                "Fake Lobby berhasil dibuat untuk " +
                nickname + "!";

            fakeFFDownload.href = resultURL;

            addActivity(
                "Fake Lobby FF",
                "Berhasil membuat Fake Lobby untuk " + nickname
            );

        } catch (error) {
            console.error("Fake FF API error:", error);

            fakeFFStatus.textContent =
                "Gagal membuat gambar: " + error.message +
                " Periksa koneksi atau izin CORS API.";
        } finally {
            fakeFFButton.disabled = false;
            fakeFFButton.textContent = "Generate Lobby";
        }
    });
}

// DOWNLOAD WINK RESULT
if (winkDownload) {
    winkDownload.addEventListener("click", async event => {
        event.preventDefault();

        if (!winkResult.src) return;

        await downloadImage(
            winkResult.src,
            "Bx8-HD-Image.png"
        );
    });
}

// DOWNLOAD FAKE FF RESULT
if (fakeFFDownload) {
    fakeFFDownload.addEventListener("click", async event => {
        event.preventDefault();

        if (!fakeFFResult.src) return;

        await downloadImage(
            fakeFFResult.src,
            "Bx8-Fake-Lobby-FF.png"
        );
    });
}

// CLEAN UP OBJECT URLS
window.addEventListener("beforeunload", () => {
    [
        winkPreviewURL,
        winkResultURL,
        fakeFFResultURL
    ].forEach(url => {
        if (url && url.startsWith("blob:")) {
            URL.revokeObjectURL(url);
        }
    });
});

// CONSOLE
console.log(
    "%c Bx8¿? WEB HUB ",
    "background:#ff304f;color:white;font-weight:bold;padding:10px"
);

console.log("Created by Bayy Official");
console.log("System initialized successfully");
console.log("Bx8¿? API Features initialized");
