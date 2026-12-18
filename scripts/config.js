function getEnvironment() {
    const hostname = window.location.hostname;

    if (hostname === "localhost" || hostname === "127.0.0.1") {
        return "local";
    }

    return "production";
}

function getEnvironmentValue(key) {
    const environments = {
        local: {
            SHOW_COPY_RELESE_NOTES_BUTTON_FOR_GITHUB: true
        },
        production: {
            SHOW_COPY_RELESE_NOTES_BUTTON_FOR_GITHUB: false
        }
    };

    return environments[getEnvironment()][key];
}

const CONFIG = {
    REPO_MAIN_URL: "https://github.com/REALegacy/realegacy.github.io",
    SHOW_COPY_RELESE_NOTES_BUTTON_FOR_GITHUB: getEnvironmentValue('SHOW_COPY_RELESE_NOTES_BUTTON_FOR_GITHUB'),
    GITHUB_USER_URL: "https://github.com",
    GITHUB_USERNAMES: {
        "foodeggs7": "foodeggs7"
    }
};