import { builder } from '../classes/Builder.js';
import Translator from '../classes/Translator.js';

const translator = new Translator({
  basePath: 'data/lang',
});

translator.load();

export class ReleaseNoteCard {
  element;

  build(data, parent) {
    this.element = document.createElement('div');
    this.element.classList.add('release-note-card');

    const cardTop = builder.addElement(
      'div',
      '',
      ['release-note-card-top'],
      [],
      '',
      this.element,
    );

    builder.addElement(
      'span',
      '',
      ['release-note-card-top-v', 'release-notes-card-label'],
      [],
      'V' + data.releaseVersionName,
      cardTop,
    );

    builder.addElement(
      'a',
      '',
      ['release-note-card-top-pr', 'release-notes-card-label'],
      [
        {
          type: 'href',
          content: CONFIG.REPO_MAIN_URL + '/pull/' + data.pullRequestId,
        },
        {
          type: 'target',
          content: '_blank',
        },
        {
          type: 'title',
          content: 'Open Pull Reqeust on github',
        },
      ],
      'PR #' + data.pullRequestId,
      cardTop,
    );

    builder.addElement(
      'span',
      '',
      ['release-note-card-top-id', 'release-notes-card-label'],
      [
        {
          type: 'title',
          content: 'Release ID',
        },
      ],
      'RID: ' + data.releaseId,
      cardTop,
    );

    builder.addElement(
      'a',
      '',
      ['release-note-card-top-id', 'release-notes-card-label'],
      [
        {
          type: 'href',
          content: CONFIG.REPO_MAIN_URL + '/issues',
        },
        {
          type: 'target',
          content: '_blank',
        },
        {
          type: 'title',
          content: 'Solved Isseus on github (click here to go to isseus)',
        },
      ],
      'Solved Isseus: ' + data.solvedIseus.length,
      cardTop,
    );

    if (CONFIG.SHOW_COPY_RELESE_NOTES_BUTTON_FOR_GITHUB) {
      builder.addElement(
        'button',
        '',
        ['release-note-card-top-copy-for-gh', 'release-notes-card-label'],
        [
          {
            type: 'data-copy-text',
            content: `V${data.releaseVersionName} \n${data.notes}\n${this.#getUlForReleseSections(data.adds, 'Features added in this version')}${this.#getUlForReleseSections(data.fixes, 'Fixes')}${this.#getUlForReleseSections(data.changes, 'Changes')}${this.#getUlForReleseSections(data.removals, 'Removals')}`,
          },
        ],
        'Copy for release',
        cardTop,
      );
    }

    const cardContent = builder.addElement(
      'div',
      '',
      ['release-note-card-content'],
      [],
      '',
      this.element,
    );

    builder.addElement(
      'span',
      '',
      ['wrap-line-break', 'release-note-card-span'],
      [],
      data.notes,
      cardContent,
    );

    this.#addInnerCard(
      translator.translate('page.releases.notes.autors', 'autors'),
      data.autors,
      'autor',
      cardContent,
    );

    const releaseCategories = builder.addElement(
      'div',
      '',
      ['release-note-card-release-cats'],
      [],
      '',
      cardContent,
    );

    this.#addInnerCard(
      translator.translate('page.releases.notes.adds', 'added'),
      data.adds,
      '',
      releaseCategories,
    );

    this.#addInnerCard(
      translator.translate('page.releases.notes.fixes', 'fixes'),
      data.fixes,
      '',
      releaseCategories,
    );

    this.#addInnerCard(
      translator.translate('page.releases.notes.changes', 'changes'),
      data.changes,
      '',
      releaseCategories,
    );

    this.#addInnerCard(
      translator.translate('page.releases.notes.removals', 'removals'),
      data.removals,
      '',
      releaseCategories,
    );

    this.#addInnerCard(
      translator.translate('page.releases.notes.fflags', 'fflags'),
      data.fflags,
      'fflags',
      cardContent,
    );

    if (data.solvedIseus.length > 0) {
      const details = builder.addElement(
        'details',
        '',
        ['release-note-card-isseus'],
        [],
        '',
        cardContent,
      );

      builder.addElement(
        'summary',
        '',
        [],
        [],
        translator.translate(
          'page.releases.notes.solvedIseus',
          'Solved Isseus',
        ),
        details,
      );

      const isseus = builder.addElement('div', '', ['release-note-card-isseus'], [], '', details);

      data.solvedIseus.forEach(isseuData => {
        this.#addIsseuCard(isseuData.autor, isseuData.description, isseuData.id, isseus);
      })
    }

    parent.appendChild(this.element);
  }

  #getUlForReleseSections(data, title) {
    let output = '';

    if (data[0] !== '') {
      output += `\n## ${title}\n`;
      data.forEach((point) => {
        output += `* ${point}\n`;
      });
    }

    return output;
  }

  #addIsseuCard(autor, description, isseuId, parent) {
    const innerCard = builder.addElement(
      'div',
      '',
      ['release-note-card-inner-card'],
      [],
      '',
      parent,
    );

    builder.addElement(
      'a',
      '',
      ['release-note-card-inner-card-title'],
      [
        {
          type: 'href',
          content:
            CONFIG.REPO_MAIN_URL + '/issues/' + isseuId,
        },
        {
          type: 'target',
          content: '_blank',
        },
      ],
      'Isseu #' + isseuId + ' by: ' + autor,
      innerCard,
    );

    builder.addElement('span', '', [], [], description, innerCard);
  }

  #addInnerCard(title, cardData, listType, parent) {
    if (listType !== '' || cardData[0] !== '') {
      const innerCard = builder.addElement(
        'div',
        '',
        ['release-note-card-inner-card'],
        [],
        '',
        parent,
      );

      builder.addElement('h3', '', [], [], title, innerCard);

      const Ul = builder.addElement(
        'ul',
        '',
        ['release-note-card-inner-card-list'],
        [],
        '',
        innerCard,
      );

      cardData.forEach((innerData) => {
        const innerDataLi = builder.addElement(
          'ul',
          '',
          ['release-note-card-inner-card-li'],
          [],
          '',
          Ul,
        );

        if (listType === 'autor') {
          builder.addElement(
            'a',
            '',
            ['release-note-card-inner-card-li-a'],
            [
              {
                type: 'href',
                content:
                  CONFIG.GITHUB_USER_URL +
                  '/' +
                  CONFIG.GITHUB_USERNAMES[innerData],
              },
              {
                type: 'target',
                content: '_blank',
              },
            ],
            innerData,
            innerDataLi,
          );
        } else if (listType === 'fflags') {
          builder.addElement(
            'span',
            '',
            ['release-note-card-inner-card-li-span'],
            [],
            innerData === ''
              ? translator.translate('page.releases.notes.none', 'geen')
              : innerData,
            innerDataLi,
          );
        } else {
          builder.addElement(
            'span',
            '',
            ['release-note-card-inner-card-li-span'],
            [],
            '● ' + innerData,
            innerDataLi,
          );
        }
      });
    }
  }

  destroy() {
    if (this.element) {
      this.element.remove();
      this.element = null;
    }
  }
}
