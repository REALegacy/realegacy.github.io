export class ReleaseNotesManager {
    init(isEnabled) {
        if (isEnabled){
            const section = document.getElementById("release-notes");

            section.style.display = "flex";
        }
    }
}

export const releaseNotesManager = new ReleaseNotesManager();