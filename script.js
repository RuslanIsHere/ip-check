// Run after HTML is fully loaded
document.addEventListener("DOMContentLoaded", init);

async function init() {
    updateStatus("Checking…");

    // Fill browser information synchronously
    fillBrowserInfo();

    try {
        // Get IP and geodata
        const ip = await fetchIp();
        updateElement("ip", ip);

        const geo = await fetchGeo(ip);
        displayGeoData(geo);

        updateStatus("Done");
    } catch (error) {
        console.error("Error:", error);
        updateStatus("error");
    }
}

/* ----------------- DOM OPERATIONS ----------------- */

function updateElement(id, value) {
    const element = document.getElementById(id);
    if (element) {
        element.textContent = value;
    }
}

function updateStatus(message) {
    updateElement("hint", message);
}

/* ----------------- BROWSER INFORMATION ----------------- */

function fillBrowserInfo() {
    const browserData = {
        browser: getBrowserName(),
        platform: getPlatformName(),
        lang: navigator.language || "—",
        tz: getTimezone()
    };

    Object.entries(browserData).forEach(([key, value]) => {
        updateElement(key, value);
    });
}

function getBrowserName() {
    const ua = navigator.userAgent;

    const browsers = [
        { pattern: "Edg/", name: "Microsoft Edge" },
        { pattern: "OPR/", name: "Opera" },
        { pattern: "Chrome/", name: "Chrome" },
        { pattern: "Firefox/", name: "Firefox" },
        { pattern: "Safari/", name: "Safari" }
    ];

    for (const { pattern, name } of browsers) {
        if (ua.includes(pattern)) return name;
    }

    return ua.includes("MSIE") || ua.includes("Trident")
        ? "Internet Explorer"
        : "Unknown";
}

function getPlatformName() {
    // Modern API (Chromium 89+)
    if (navigator.userAgentData?.platform) {
        return navigator.userAgentData.platform;
    }

    // Fallback for other browsers
    return detectPlatformFromUA(navigator.userAgent);
}

function detectPlatformFromUA(ua) {
    const platforms = [
        { pattern: /Windows NT/i, name: "Windows" },
        { pattern: /Android/i, name: "Android" },
        { pattern: /iPhone|iPad|iPod/i, name: "iOS" },
        { pattern: /Mac OS X.*Mobile/i, name: "iOS (Safari)" },
        { pattern: /Mac OS X/i, name: "macOS" },
        { pattern: /CrOS/i, name: "Chrome OS" },
        { pattern: /Linux/i, name: "Linux" }
    ];

    for (const { pattern, name } of platforms) {
        if (pattern.test(ua)) return name;
    }

    return "Unknown";
}

function getTimezone() {
    try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone || "—";
    } catch {
        return "—";
    }
}

/* ----------------- FETCHING IP AND GEODATA ----------------- */

async function fetchIp() {
    const endpoints = [
        "https://api.ipify.org?format=json",
        "https://api64.ipify.org?format=json"
    ];

    for (const url of endpoints) {
        try {
            const response = await fetch(url);
            if (response.ok) {
                const data = await response.json();
                return data.ip;
            }
        } catch (error) {
            console.warn(`Error when requesting ${url}:`, error);
        }
    }

    throw new Error("Failed to get IP address");
}

async function fetchGeo(ip) {
    const url = `https://ipapi.co/${ip}/json/`;
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`Error getting geodata: ${response.status}`);
    }

    return response.json();
}

function displayGeoData(geo) {
    const country = [geo.country_name, geo.country]
        .filter(Boolean)
        .join(" / ") || "—";

    updateElement("country", country);
    updateElement("city", geo.city || "—");
    updateElement("asn", geo.org || geo.asn || "—");

    if (geo.timezone) {
        updateElement("tz", geo.timezone);
    }
}
