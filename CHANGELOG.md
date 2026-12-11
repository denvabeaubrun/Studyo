# Changelog

All notable changes to Studyo are listed here, newest first.

## [Unreleased]

### Added
- Pick a color for the Pomodoro pod: six swatches under the click wheel (blue, green, yellow, pink, purple, coral). The phone mini player follows it, and the choice is remembered in this browser. Each swatch has a screen-reader label and shows which one is picked (`podColors.js`).
- 5 new tests for pod colors (`podColors.test.js`).

### Changed
- The timer's Rain sound is calmer. It used to be bright, hissy white noise; it is now a soft, low rain bed (pink noise filtered to about 180–2,600 Hz) with a slow swell, sparse gentle drops, stereo width, and a one-second fade-in. The 12-second loop is blended at the seam so it repeats without a click.

## [1.0.0] - 2026-12-11

The CISC 4900 course release.

### Added
- Set editor: rename a set, fix the front or back of any card, delete cards, add cards by hand, or delete the whole set. Nothing changes until "Save", empty cards are dropped with a warning, and leaving with unsaved changes asks first (`SetEditor.jsx`). An "✏️ Edit" button on every set opens it.
- Review step after upload: a new set opens in the editor with a note to check the generated cards, or a "No cards found" note if the notes didn't make any.
- "Edit subject" and "Edit class" buttons: rename, change the emoji or color, or delete. Deleting asks first and says how many classes or sets go with it. The last subject can't be deleted.
- "Import my data" in the footer: loads a file from "Download my data" after a confirmation. Wrong or damaged files get a message and change nothing (`parseImport` in `storage.js`).
- "Study the N still learning" on the Set complete screen, to go through only the cards not yet mastered.
- "Retry the N I missed" on the quiz results screen. Wrong answers still come from the whole set, so even one question has choices. Retries don't count toward the score history.
- Quiz score history: each set remembers its last 5 full-quiz scores, shown on the results screen, and the sets list shows the best score.
- Small, tested helpers for editing and deleting data and for the score history (`studyData.js`).
- 15 new tests (`studyData.test.js`, `parseImport` in `storage.test.js`).
- New README screenshots: reviewing cards after an upload, a mastered set, and quiz score history.
- "Sample" badge on the two built-in Biology sets, so they aren't mistaken for your own notes. Hover it for a tip. It shows for everyone, including students whose data was saved before the badge existed (the sets are recognized by id, `isSampleSet` in `defaultSubjects.js`).
- 4 new tests for sample sets (`defaultSubjects.test.js`).
- "New subject" tile now works, and classes get a matching "New class" tile. A short form asks for a name, an emoji and a color (a class can keep its subject's color). Empty names and exact duplicates get a message. The new subject or class opens right away and is saved like everything else (`NewItemModal.jsx`).
- Celebrations (#29): a "+1 mastered" pop when a card is marked "Got it", and confetti when every card in a set is mastered or a quiz score is 80% or higher. A perfect score gets its own message; lower scores get encouragement and no confetti. No confetti with reduced motion (`Confetti.jsx`, `celebrate.js`).
- "Set complete" screen at the end of Flashcards, with mastered and still-learning counts, "Study again" and "Back to sets". The last card's Next button is now "Finish".
- 🏆 Mastered badge on fully mastered sets in the sets list.
- Screen-reader and keyboard support on Flashcards and Quiz. The card is a button that reads out the side that's showing; ← and → move between cards; marks and quiz answers are announced; quiz answers are a labeled group with number keys (1 to 4) and ✓/✗ marks plus words, so right and wrong don't rely on color; focus moves to "Next" after answering and to the results heading at the end; visible focus outlines.
- Subject and class tiles are buttons, so they can be reached with Tab and opened with Enter.
- 15 new tests for celebrations and new ids (`celebrate.test.js`, `ids.test.js`).
- README screenshots of the homepage in light and dark mode and of the Brain Fog game (`docs/screenshots`).
- Notes written as ongoing sentences now become real questions (`noteFacts.js`). "the revolution was during 1775 to 1783 and it started because of taxes" becomes "When was the revolution?" and "Why did the revolution start?". Understands when, why, what caused, what led to, who, where, and "X is a ..." sentences, in past and present tense; "it"/"they" refer to the sentence before. Other sentences with a date, number, or name become fill-in-the-blank cards that hide that key fact instead of a random word.
- 15 new tests for sentence notes (`noteFacts.test.js`).
- Dark mode, with a sun/moon switch in the top bar. It follows the device's setting until a choice is made, then remembers it in the browser. The saved theme is applied before the page draws, so there is no white flash. Colors now come from shared variables in `theme.css`; bright cards and answer buttons keep dark text in both themes.
- Five ad-free music tracks for the timer (Rain Piano, Soft Music, Lullaby, Inspiring Violin, Rain Sounds) from Pixabay, served from `public/music` with the artists credited on the pod's screen.
- Brain Fog timer on/off switch, remembered in the browser, for students who read more slowly, use a screen reader, or find time pressure stressful. With the timer off there is no speed bonus (500 points per right answer), so the score stays fair.
- 6 new tests for playing Brain Fog without the timer (`fogGame.test.js`).
- Privacy notice in the footer and the upload box: no accounts or tracking, and notes never leave the browser.
- "Download my data" button in the footer that saves all subjects, sets and progress as a `.json` file.
- Responsible Design section in the README: who is affected, privacy, data choices, honest design, consequences, limitations and bias, vulnerable users, and ethics.
- Brain Fog game, a fourth way to study. A timed quiz (15 seconds per question, up to 10 questions) where right answers clear a fog cloud. Faster answers and streaks score more points; missed cards are listed at the end with their answers. Keys 1 to 4 pick an answer. Questions go both ways (term to definition and definition to term).
- 26 new tests for the Brain Fog rules (`fogGame.test.js`).
- Match game, a third way to study next to Flashcards and Quiz. Pair terms with definitions against a timer; up to 6 cards per round, with time and mistakes shown at the end and a "Play again" button. It replaces the disabled "Game" button. Works with keyboard and screen readers, and respects reduced-motion settings.
- 13 new tests for the Match rules (`matchGame.test.js`).
- Saved progress. Subjects, sets, and mastered cards are saved in the browser (local storage) and are still there after a refresh. Saved data is checked on load and falls back to the sample data if it is damaged. If saving fails (storage full or blocked), a warning is shown. A "Reset saved data" button in the footer clears it.
- 14 new tests for saving and loading (`storage.test.js`).
- README Requirements section: user needs, a requirements table (need, feature, input and output, how it is checked), measurable targets, use cases including a bad-input case, and assumptions.
- PDF upload. The text is read in the browser and shown in the notes box so it can be checked and edited before cards are made. Handles up to 20 MB and 150 pages; scanned or password-protected PDFs get a clear message.
- Messy-notes cleanup (`cleanNotes`): rejoins words split by a hyphen at the end of a line, rejoins sentences broken across lines, removes page numbers and headers/footers that repeat on every PDF page, and fixes ligatures and odd spaces.
- New card formats: `Q:` / `A:` pairs, a question line followed by its answer, and "X is/are ..." sentences.
- Tests for the new behavior (`generateCards.test.js`, `readPdf.test.js`).
- Top navigation bar (`SiteNav`) with links to Home, Subjects, How it works, and Progress, plus a Timer link. The current section is underlined, and the links work from inside a class or study screen too.
- Homepage sections under the subjects grid (`HomeSections`): How it works, Your progress, Meet the pod, and a slim footer.
- Progress tracker showing cards mastered overall and per subject, based on your actual sets.
- One-line tip under "My subjects".

### Changed
- The sample cards now start unmastered, so new students don't begin with progress they didn't make. (Saved data keeps its progress; "Reset saved data" gets the new start.)
- Quiz results say more than the score: a title and message that fit it, plus a "Back to sets" button.
- New sets get short ids (one more than the biggest in the class) instead of a timestamp (`ids.js`).
- README: features, requirements (R17, R18), accessibility and responsible design notes updated; removed the fixed items from "Known limitations".

### Fixed
- All lint errors (`npm run lint` is clean). The Pomodoro timer now finishes a session from inside its countdown instead of a second effect, saves the latest values for its callbacks after each render instead of during it, and pauses a YouTube song on phones when the sheet is closed rather than in an effect. Behavior is the same.
- After answering a quiz question, the other answers are no longer greyed out too far to read.
- README brought up to date: "Working now" lists dark mode, the privacy notice, data download, ad-free music and sentence notes; "Known limitations" now names the missing card editing, import, the unused "New subject" tile, and the missing screen-reader labels on Flashcards and Quiz; the top bar, homepage sections and music are described.
- Quick typed notes (lowercase lines with no periods) are no longer joined together as if they were wrapped PDF lines, and a short note like "the war ended in 1918" is no longer mistaken for a term heading.
- The timer no longer lists YouTube songs, because YouTube embeds can show ads. The privacy notice and README now say nothing loads from outside services.
- The timer's YouTube songs are now instrumental study beats (Lofi Girl and Chillhop streams) instead of songs with vocals, which are less distracting while reading.
- YouTube songs in the timer use YouTube's privacy-enhanced mode (`youtube-nocookie.com`).
- Study set buttons wrap onto a second line on narrow screens.
- Match and Brain Fog share one helper for picking cards without confusing duplicates (`pickDistinctCards`).
- The starting data moved from `App.jsx` into `data/defaultSubjects.js`.
- The deploy workflow uses Node 22 (required by the PDF library, `pdfjs-dist`).
- The header is now a flat bar that blends into the page, replacing the plain logo header.

## [0.1.0] - 2026-10-26

### Added
- Automated tests for flashcard generation (`src/utils/generateCards.test.js`), run with `npm test`.
- Comments explaining the purpose, props, and main functions of `App.jsx`, `FlashcardViewer.jsx`, `QuizView.jsx`, and `UploadModal.jsx`.
- This changelog.

### Changed
- README rewritten with accurate features, project structure, project status, and known limitations.
- Clearer error message when a non-`.txt`/`.md` file is uploaded.

### Fixed
- Notes with fewer than 5 term/definition pairs no longer produce an extra garbled fill-in-the-blank card made from the whole set of notes.

### Removed
- Unused template files: `App.css`, `react.svg`, `vite.svg`, `hero.png`, and `icons.svg`.

## 2026-10-07

### Added
- Flashcard front/back styles.

### Changed
- `generateCards` rewritten to understand more note formats (colons, dashes, arrows, equals signs, tabs, and term/definition line pairs) and to drop duplicate terms.

## 2026-10-06

### Added
- Decorative `Stars` and `Critters` components on the homepage.
- Hand-drawn marker circle around "studious" in the title.
- New song in the Pomodoro playlist.

## 2026-10-04 – 2026-10-05

### Added
- Pomodoro timer with focus, short break, and long break modes.
- Music player for the Pomodoro timer, including YouTube songs.
- Shared page layout (`Layout.css`).

### Changed
- Pomodoro sound controls and styles improved.
- New background color.

## 2026-09-21 – 2026-09-25

### Added
- Study sets inside subjects and classes.
- Notes upload with flashcard generation.
- Flashcard and quiz modes.
- Automatic deployment to GitHub Pages with GitHub Actions.
- Project README.

### Fixed
- CSS syntax error in the quiz results styles.

## 2026-05-01

### Added
- Initial React + Vite project setup.
