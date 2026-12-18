import { ReleaseNoteCard } from "../components/ReleaseNoteCard.js";
import { dataHandler } from "./DataHandler.js";

export class ReleaseNotesManager {

    #currentRelease;
    #historyReleases = [];
    #isLaoded;

    async init() {
        const section = document.getElementById("release-notes");

        section.style.display = "flex";

        await this.#prepareNotes();
    }

    async #prepareNotes() {
        dataHandler.load();
        const data = await dataHandler.getData();

        for(let i = 0; i < data.websiteReleases.length; i++) {
            const releaseNote = data.websiteReleases[i];

            if (releaseNote.releaseId === data.websiteReleases.length - 1) {
                this.#currentRelease = releaseNote;
            } else {
                this.#historyReleases.push(releaseNote);
            }
        }

        this.#isLaoded = true;
    }

    async showNotes() {
        const loaded = this.getIsLaoded();

        if (!loaded) {
            await this.waitForLoaded();
        }

        this.showNote(this.#currentRelease, 'current-release');

        const unOrderedNotes = this.#historyReleases;

        const orderedNotes = unOrderedNotes.sort((a, b) => b.releaseId - a.releaseId);

        orderedNotes.forEach(note => {
            if (note.releaseId > 0) {
                this.showNote(note, 'history-releases-content');
            }
        });

        const copyForReleaseNotesButtons = document.querySelectorAll('.release-note-card-top-copy-for-gh')

        copyForReleaseNotesButtons.forEach(button => {
            const copyText = button.getAttribute('data-copy-text')

            button.addEventListener("click", async () => {
                await navigator.clipboard.writeText(copyText);
                window.alert("copied text")
            });
        })
    }

    showNote(noteData, parentId) {
        const newCard = new ReleaseNoteCard();

        newCard.build(noteData, document.getElementById(parentId));
    }

    getIsLaoded() {
        return this.#isLaoded;
    }

    waitForLoaded() {
      return new Promise(resolve => this.getIsLaoded() === true); 
    }

    getHistoryNote() {

    }
}

export const releaseNotesManager = new ReleaseNotesManager();