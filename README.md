# Studyo

**Studyo** is a study app designed to make studying easier and more organized. Students can organize their coursework by subject and class, upload study notes, and turn those notes into interactive flashcards and quizzes.

🔗 **Live Demo:** https://denvabeaubrun.github.io/Studyo/

| Light mode | Dark mode |
| --- | --- |
| ![Studyo homepage in light mode, with subject cards and the Pomodoro timer](docs/screenshots/home-light.png) | ![Studyo homepage in dark mode](docs/screenshots/home-dark.png) |

| Check new cards after an upload | Celebrate a mastered set |
| --- | --- |
| ![Set editor in review mode: a yellow note says Studyo made 5 cards from the notes, with each card's front and back editable and a trash button](docs/screenshots/review-cards.png) | ![Set complete screen with a trophy, confetti, and buttons to study the cards still being learned](docs/screenshots/set-mastered.png) |

| Quiz score history | Brain Fog game |
| --- | --- |
| ![Quiz results: perfect score with confetti and the last tries shown as 80% then 100%](docs/screenshots/quiz-history.png) | ![Brain Fog game: a right answer clears 25% of the fog cloud, with points, a streak and the 15-second timer](docs/screenshots/brain-fog.png) |

## Features

* 📚 **Subject & Class Organization**
  Organize study sets by subject and class, each with its own color and emoji. Add your own subjects and classes with the "New subject" and "New class" tiles (pick a name, emoji and color), and rename or delete them with "Edit subject" and "Edit class".

* ✏️ **Edit Cards and Sets**
  Fix the front or back of any card, delete cards, add cards by hand, rename a set, or delete it. Right after an upload the new set opens in the editor so you can check the generated cards before studying.

* 📝 **Study Notes Upload**
  Paste notes or upload `.txt`, `.md` or `.pdf` files.

* 🧠 **Automatic Flashcards**
  Turns notes into flashcards by detecting formats like `Term: definition`, `Term - definition`, `Q:`/`A:` pairs, and term/definition line pairs. Notes written as ongoing sentences become real questions: "the revolution was during 1775 to 1783 and it started because of taxes" becomes "When was the revolution?" and "Why did the revolution start?". It understands when, why, what caused, what led to, who, and where, and reads "it" or "they" as the subject of the sentence before. Other sentences with a date, number, or name become fill-in-the-blank cards that hide that key fact.

* ❓ **Quiz Mode**
  Multiple-choice quizzes built from a study set, with randomized answer choices and a score. Press 1 to 4 to answer; right and wrong answers are marked with ✓ and ✗, not color alone. "Retry the ones I missed" quizzes you on just those, and each set remembers your last 5 full-quiz scores (shown on the results screen, with your best score in the sets list).

* 🎮 **Match Game**
  Pair each term with its definition against the clock. Each round uses up to 6 cards from a set, and shows your time and mistakes at the end.

* 🌫️ **Brain Fog Game**
  A timed quiz game. Answer before the 15-second timer runs out (the timer can be turned off): faster answers and streaks score more points, and right answers clear a fog cloud. Wrong or late answers let the fog creep back. At the end you see your score, accuracy, best streak, and the cards you missed. Press 1 to 4 to answer.

* ⏱️ **Pomodoro Timer**
  Focus (25 min), short break (5 min), and long break (15 min) modes, with a built-in music player (ad-free piano, violin and rain tracks, plus calm rain and brown noise). Pick a color for the pod from the swatches under its click wheel.

* 🌙 **Dark Mode**
  A sun/moon switch in the top bar. It follows your device's light or dark setting until you pick one, then remembers your choice.

* 📈 **Mastery Tracking**
  Mark cards "Got it" or "Still learning" and see a mastery progress bar for each set. Flip a card with Enter or Space and move with the arrow keys. A "Set complete" screen shows how the run went, with a button to study only the cards still being learned, and a fully mastered set gets a 🏆 badge.

* 🎉 **Celebrations**
  A "+1 mastered" pop when a card is marked "Got it", and confetti when every card in a set is mastered or a quiz score is 80% or higher (a perfect score gets its own message). Lower scores get an encouraging message instead. Confetti is turned off for people who turn on "reduce motion".

## How It Works

1. **Choose a subject and class**
2. **Add your study notes**
3. **Generate a study set**
4. **Study with flashcards**
5. **Test yourself with a quiz, or play Match or Brain Fog**
6. **Track your progress**

### Example

A student studying for a biology exam can paste notes such as:

```text
Mitochondria: The powerhouse of the cell
Ribosome - Builds proteins from amino acids
```

Notes written as sentences work too:

```text
the american revolution was during 1775 to 1783 and it started because of taxes
The Declaration of Independence was written by Thomas Jefferson.
```

becomes "When was the american revolution?", "Why did the american revolution start?", and "Who wrote the Declaration of Independence?".

Studyo turns each line into a flashcard (front: the term, back: the definition). The student can then flip through the cards, mark which ones they've mastered, take a multiple-choice quiz, and use the Pomodoro timer to stay focused.

## Requirements

### Who it's for and what they need

Studyo is for students who keep notes in messy formats (typed notes, copied text, PDFs from a professor) and want to practice from them without retyping everything. Their needs:

* Keep material for different classes organized in one place.
* Turn notes into practice material quickly, whatever format the notes are in.
* Study in more than one way (flip cards, quiz) and see what they've mastered.
* Stay focused while studying.
* Get a clear message, not a broken result, when an upload doesn't work.

### Requirements

| ID | User need | Feature | Input -> output | How it's checked |
|----|-----------|---------|-----------------|------------------|
| R1 | Keep classes organized | Subjects, classes, and study sets | Names and colors -> subject grid with classes and sets inside | Manual |
| R2 | Make cards from notes | Card generation (`generateCards.js`) | Pasted text or `.txt`/`.md` -> flashcards | Automated tests |
| R3 | Use messy notes as they are | Notes cleanup (`cleanNotes`) | Split words, wrapped lines, page numbers, repeated headers -> clean card text | Automated tests |
| R4 | Use PDFs from class | PDF reader (`readPdf.js`) | Text PDF up to 20 MB and 150 pages -> editable text in the notes box | Manual + automated tests for line rebuilding |
| R5 | Not get broken results | Upload error messages | Scanned, password-protected, damaged, or oversized file -> clear message, no cards | Manual |
| R6 | Study by flipping cards | Flashcard viewer | A set -> cards marked "Got it" or "Still learning" | Manual |
| R7 | Test myself | Quiz mode | A set -> multiple-choice quiz | Manual |
| R8 | Stay focused | Pomodoro timer (always visible) | Start/pause -> 25-minute focus sessions with breaks and music | Manual |
| R9 | See what I've mastered | Progress tracker | Marked cards -> overall and per-subject mastery % | Manual |
| R10 | Keep my work between visits | Saving in the browser (`storage.js`) | Any change -> still there after a refresh; "Reset saved data" returns to the samples | Automated tests + manual |
| R11 | Use it without installing anything | GitHub Pages deploy | Merge to `main` -> live site updates | GitHub Actions run is green |
| R12 | Practice without it feeling repetitive | Match game (`MatchGame.jsx`, `matchGame.js`) | A set with 2 or more different cards -> timed pairing of terms and definitions, with time and mistakes shown | Automated tests + manual |
| R13 | Practice under pressure, with quick feedback | Brain Fog game (`FogGame.jsx`, `fogGame.js`) | A set with 2 or more different cards -> up to 10 timed questions, points for speed and streaks, a score, and a list of missed cards | Automated tests + manual |
| R14 | Keep control of my own data | Privacy notice, "Download my data", "Reset saved data" | Click -> a `.json` copy of all data, or all saved data erased after a confirmation | Manual |
| R15 | Practice without time pressure | Brain Fog timer on/off switch | Timer off -> no time limit and no speed bonus (500 points per right answer); the choice is remembered | Automated tests + manual |
| R16 | Use notes written as sentences | Sentence reader (`noteFacts.js`) | Ongoing notes like "X was during 1775 ... and it started because of Y" -> when / why / what caused / what led to / who / where questions, and key-fact blanks | Automated tests |
| R17 | Add my own subjects and classes | "New subject" / "New class" form (`NewItemModal.jsx`, `ids.js`) | Name, emoji and color -> a new subject or class that is saved and opens right away; empty and duplicate names get a message | Automated tests (`ids.test.js`) + manual |
| R18 | Feel rewarded for real progress | Celebrations (`celebrate.js`, `Confetti.jsx`) | A fully mastered set or a quiz score of 80%+ -> confetti and a message; lower scores -> encouragement, no confetti | Automated tests (`celebrate.test.js`) + manual |
| R19 | Fix cards the generator got wrong | Set editor (`SetEditor.jsx`, `studyData.js`), opened automatically after an upload | Edit, delete or add cards, rename or delete a set -> saved set; empty cards are dropped with a warning | Automated tests (`studyData.test.js`) + manual |
| R20 | Organize and clean up my classes | "Edit subject" / "Edit class" | Rename, recolor or delete (with a confirmation naming what else is removed) | Automated tests + manual |
| R21 | Move my work to another device | "Import my data" (`parseImport`) | A "Download my data" file -> all subjects and sets restored after a confirmation; any other file -> a message and no change | Automated tests (`storage.test.js`) + manual |
| R22 | Focus on what I don't know yet | "Study the N still learning", "Retry the N I missed", quiz score history | Results screen -> a round with only the missed cards; full quizzes -> last 5 scores and best score | Automated tests + manual |

### Measurable targets

* **M1.** Every "Term: definition" line in pasted notes becomes exactly one card. Checked by automated tests.
* **M2.** The 3-page messy test PDF produces 8 cards, with no cards made from the repeated header or page numbers.
* **M3.** An upload that is over 20 MB, password protected, damaged, or has no text creates 0 cards and shows a message.
* **M4.** Mastery % always equals cards marked "Got it" divided by total cards, shown overall and per subject.
* **M5.** After a refresh, subjects, sets, and mastered cards are exactly as they were. Saved data that is damaged or out of date never crashes the app; it falls back to the sample data. Checked by automated tests and in a browser.
* **M6.** In Match, every card in a round appears once as a term and once as a definition, no two cards share the same front or back, and a round can be completed by pairing every tile. Checked by automated tests and in a browser.
* **M7.** In Brain Fog, every question has the right answer exactly once among its options, a right answer scores 500 to 1000 points plus a streak bonus, a wrong or late answer scores 0, and fog cleared never goes below 0% or above 100%. Checked by automated tests and in a browser.
* **M8.** With the Brain Fog timer off, a question never times out and a right answer scores exactly 500 points plus the streak bonus, never more than with the timer on. Checked by automated tests.
* **M9.** Each sentence that states a time, cause, effect, author, or place in a supported pattern becomes one question card with the right answer on the back, and "it"/"they" refer to the subject of the sentence before. Sentences with no clear fact and no date, number, or name make no card. Checked by automated tests.
* **M10.** All automated tests (130 now) pass and the build succeeds before a pull request is merged.

### Use cases

1. **Quick study set (expected input):** a student pastes "Term: definition" lines for a biology unit and gets one card per line.
2. **Messy PDF (expected input):** a student uploads a PDF with page numbers, a header on every page, and words split across lines. The text is cleaned, shown for editing, and turned into cards.
3. **Study session:** a student runs a 25-minute Pomodoro, flips cards, marks the ones they know, and sees the progress percentage go up.
4. **Notes written as sentences (expected input):** a student types quick notes in class, all lowercase with no periods ("world war 1 started in 1914 / it was caused by ..."). Each line becomes a question: "When did world war 1 start?", "What caused world war 1?".
5. **Bad upload (unexpected input):** a student uploads a scan of a page. Studyo explains that no text was found and asks for a text-based PDF or pasted text instead of making empty cards.

### Assumptions and constraints

* Notes are mostly text. Scanned pages and images aren't supported yet.
* Everything runs in the browser. Data is saved in this browser on this device only (local storage), with no accounts. It doesn't sync between devices, and clearing the site's data or using a private window starts fresh.
* An API key can't be kept safely in browser code, so AI generation needs a small server-side proxy first.

## Responsible Design

### Who is affected

* **Students (main users):** high school and college students studying for classes. Some may be under 13 if a teacher shares the site, so Studyo is built to collect nothing about anyone.
* **Students who need extra support:** people who use a keyboard or screen reader, who read more slowly or are learning English, who are sensitive to motion, or who get anxious under time pressure.
* **People sharing a device:** students on a family, school, or library computer, where the next person could see saved notes.
* **Teachers and classmates:** indirectly, through how well the cards match the real course material and whether students rely on them too much.
* **Content owners:** notes and PDFs often come from professors or textbooks, and the songs in the timer belong to their artists.

### Privacy and data collection

* There are **no accounts, no ads, no analytics, and no tracking**. Studyo has no server and collects no personal information.
* Notes, PDFs, cards, and progress are processed and saved **only in the browser on that device** (local storage). The original notes aren't saved, only the cards made from them.
* PDFs are read in the browser (`readPdf.js`); files are never uploaded.
* **Nothing loads from outside services.** The timer's music is a set of files served from the site itself (`public/music`), with no ads or tracking. Music is off by default, and Rain and Brown Noise are generated in the browser. The code can still play YouTube songs (in privacy-enhanced mode, `youtube-nocookie.com`), but none are listed, because YouTube embeds can show ads.
* This is explained in plain words in the site footer and in the upload box.
* **If AI card generation is added later**, notes would be sent to an outside service for the first time. Before that ships, students must be told clearly and choose it themselves, with the current in-browser generator kept as the default, and the API key kept on a server, not in the browser.

### Choices students have about their data

* **Download my data:** saves a `.json` copy of all subjects, sets, and progress, so students own their work without needing an account.
* **Import my data:** loads that file back in, on the same device or a different one. The file is checked first, and the student confirms before anything is replaced; a wrong or damaged file changes nothing.
* **Fix or remove anything:** cards, sets, classes and subjects can all be edited or deleted. Deleting asks first and says what else will be removed.
* **Reset saved data:** erases everything on this device. It asks for confirmation first and says exactly what will be erased.
* **Music is opt-in:** no music plays until a student picks a track.
* **Brain Fog timer on or off:** the choice is remembered on that device.

### No misleading or manipulative design

* No streak-loss guilt messages, notifications, countdown sales, ads, or "are you sure you want to stop studying?" screens. Leaving is always one click ("Back").
* Game rewards (points, streaks, fog cleared) are only about answering correctly, never about time spent in the app.
* Results are honest: the end screens show accuracy, mistakes, and missed cards, not only the wins.
* The built-in example sets carry a "Sample" badge and start with no cards mastered, so a new student isn't shown progress or notes that aren't theirs.
* Celebrations only mark real progress (mastering a whole set, or a quiz score of 80% or more). They don't fire for time spent, and there are no streaks to lose. Confetti for an already-mastered set only plays once.
* Turning the Brain Fog timer off removes the speed bonus, so the score stays fair and the switch can't be used to inflate it.
* The games are labeled as practice and **don't change mastery**. Only the student marking a card "Got it" does that, so the progress tracker isn't inflated by games.

### Communicating consequences

* Erasing data asks for confirmation and states what will be lost.
* If saving fails (storage full or blocked), a warning says changes will be lost on refresh.
* Bad uploads (scanned, password protected, too large) get a clear message instead of empty cards.
* Brain Fog shows the correct answer after every miss, explains on screen what the timer switch changes, and says the game doesn't change mastery.

### Bias and limitations

* **Card generation is rule-based** and tuned to English-style notes ("Term: definition", "Q: / A:", "X is ...", and sentences like "X was during ..." or "X started because ..."). Notes in other languages, math with symbols, diagrams, and very informal notes can produce missing or wrong cards. A sentence that doesn't fit a pattern and has no date, number, or name is skipped rather than turned into a bad card, so some notes may not become cards. After every upload the new cards open in the editor for checking, and any card can be fixed or deleted later.
* **Wrong answer choices** in Quiz and Brain Fog come from other cards in the same set, so a small set gives fewer, easier choices, and similar cards can make a question confusingly hard.
* **Mastery is self-reported.** A student can mark "Got it" too early; the tracker shows what they marked, not what they know.
* **Timers favor fast readers.** That's why the Brain Fog timer can be turned off, and Match only measures time without a limit.
* **PDF reading** can jumble two-column layouts and can't read scanned pages.
* **Device only:** data is lost if site data is cleared, and only moves between devices through "Download my data" and "Import my data".

### Protecting vulnerable users

* **Younger students:** no sign-up, no personal information, no chat or sharing features, and no ads.
* **Disabilities:** the games work with the keyboard (keys 1-4 in Brain Fog, Tab and Enter in Match), have screen-reader labels and spoken status updates, and respect the device's reduced-motion setting. Flashcards and Quiz do too: the card reads out the side that's showing, marks and answers are announced, quiz answers are a labeled group with ✓/✗ and words (not color alone), focus moves to "Next" after answering and to the results heading at the end, and subject and class tiles are real buttons. Confetti is hidden with reduced motion. Dark mode follows the device setting.
* **Test anxiety:** the Brain Fog timer can be turned off, every game starts fresh, and a low score leads to a review list, not a punishment.
* **Shared computers:** the footer reminds students to use "Reset saved data" when done.

### Ethical and social considerations

* **Academic integrity:** Studyo is for studying a student's own notes, not for completing graded work. Generated cards are a starting point to review, not a source of truth.
* **Over-reliance:** cards are only as good as the notes they come from. The upload box and this README ask students to check them.
* **Copyright:** students should only upload material they have the right to use for their own study. Studyo keeps it on their device and never shares or publishes it. The timer's music is from Pixabay under the Pixabay Content License, which allows use in a project like this; the artists are credited on the pod's screen anyway. Downloaded copies of commercial songs are never used.
* **Wellbeing:** the Pomodoro timer builds in breaks, and the games avoid features designed to keep students in the app longer than they need.
* **Access:** the app is free, works in any modern browser, and needs no account, so students without paid tools can use it.

## Technology

### Frontend

* React
* Vite
* JavaScript
* CSS

### Deployment

* GitHub Pages (via GitHub Actions)

### Version Control

* Git & GitHub

### Planned

* Anthropic Claude API for AI-powered card generation

## Project Structure

```text
src/
├── components/
│   ├── UploadModal.jsx       # Paste or upload notes
│   ├── FlashcardViewer.jsx   # Flip through cards, mark mastery
│   ├── QuizView.jsx          # Multiple-choice quiz
│   ├── MatchGame.jsx         # Match game: pair terms with definitions
│   ├── FogGame.jsx           # Brain Fog game: timed quiz with a fog cloud
│   ├── Pomodoro.jsx          # Study timer + music player (tracks in public/music)
│   ├── SiteNav.jsx           # Top bar with section links and the dark mode switch
│   ├── HomeSections.jsx      # Homepage sections and the footer
│   ├── NewItemModal.jsx      # "New subject" / "New class" form
│   ├── Confetti.jsx          # Confetti burst for celebrations
│   ├── SetEditor.jsx         # Edit, delete and add cards; review after upload
│   ├── Stars.jsx             # Decorative star field (homepage)
│   └── Critters.jsx          # Decorative animated characters
├── data/
│   └── defaultSubjects.js    # Starting subjects, classes, and sample sets
├── hooks/
│   ├── usePersistentSubjects.js  # Loads and saves data in the browser
│   └── useTheme.js           # Light/dark mode switch
├── utils/
│   ├── generateCards.js      # Notes → flashcards logic
│   ├── noteFacts.js          # Sentences → when/why/who/where questions
│   ├── fogGame.js            # Brain Fog rules (questions, scoring, game state)
│   ├── matchGame.js          # Match game rules (build a round, check a pair)
│   ├── celebrate.js          # When to celebrate and what the results screens say
│   ├── ids.js                # Ids for new subjects, classes and sets
│   ├── studyData.js          # Edit/delete helpers and quiz score history
│   ├── readPdf.js            # PDF text extraction
│   └── storage.js            # Saves/loads data in local storage
├── theme.css                 # Light and dark mode colors
├── App.jsx                   # Main app: subjects, classes, sets, navigation
├── Layout.css
└── index.css
```

### Key Components

**`App.jsx`**
Acts as the central hub of the application and manages the flow between subjects, classes, study sets, flashcards, and quizzes.

**`utils/generateCards.js`**
Processes study notes and generates flashcards using text-pattern rules. It recognizes common note formats (colons, dashes, arrows, equals signs, tabs, and term/definition line pairs) and removes duplicate terms. Lines written as sentences go to `utils/noteFacts.js`, which turns them into when / why / what caused / what led to / who / where questions, follows "it" and "they" back to the sentence before, and otherwise blanks out a date, number, or name.

**`utils/storage.js` and `hooks/usePersistentSubjects.js`**
Save all subjects, sets, and mastered cards in the browser's local storage after every change, and load them on startup. Saved data is checked first; if it is missing, damaged, or from a different version, the app falls back to the sample data in `data/defaultSubjects.js`. A "Reset saved data" button in the footer clears it.

**`components/UploadModal.jsx`**
Provides the interface for adding study material through pasted notes or uploaded `.txt`/`.md`/`.pdf` files. PDF text is read in the browser (`src/utils/readPdf.js`) and shown in the notes box so it can be edited before cards are made.

**`components/FlashcardViewer.jsx`**
Displays study cards one at a time and allows students to mark cards as either "Got it" or "Still learning." Ends with a "Set complete" screen; confetti plays when the whole set is mastered (rules in `utils/celebrate.js`).

**`components/NewItemModal.jsx`**
The form behind the "New subject" and "New class" tiles, and the "Edit subject" / "Edit class" buttons: name, emoji and color (a class can keep its subject's color), plus Delete when editing. New ids come from `utils/ids.js`. The last subject can't be deleted, so there is always somewhere to put sets.

**`components/SetEditor.jsx` and `utils/studyData.js`**
The set editor: rename a set, fix, delete or add cards, or delete the set. Nothing changes until "Save", and leaving with unsaved changes asks first. It opens automatically after an upload so new cards get checked. `studyData.js` holds the small, tested helpers that update or delete a subject, class or set without changing the original data, and the quiz score history (last 5 tries per set).

**`components/MatchGame.jsx` and `utils/matchGame.js`**
The Match game. `matchGame.js` builds a round (up to 6 cards, skipping cards that share a front or back) and checks pairs; `MatchGame.jsx` is the screen with the timer, mistake count, and results. It doesn't change which cards are marked mastered.

**`components/FogGame.jsx` and `utils/fogGame.js`**
The Brain Fog game. `fogGame.js` builds the questions, scores answers (500 to 1000 points by speed, plus a streak bonus), tracks the fog level, and runs the whole game as a reducer so it can be tested without a screen. `FogGame.jsx` is the screen: the cloud, timer, answer buttons, and results. It doesn't change which cards are marked mastered.

**`components/QuizView.jsx`**
Creates multiple-choice quizzes from study sets, including randomized answer choices and score tracking. The results message and confetti come from `utils/celebrate.js`. "Retry the N I missed" quizzes only those cards (with wrong answers still drawn from the whole set); full quizzes are saved to the set's score history.

**`components/SiteNav.jsx` and `hooks/useTheme.js`**
The top bar: section links and the sun/moon switch. `useTheme.js` follows the device's light/dark setting until a choice is made, then remembers it; the colors are in `theme.css`.

**`components/HomeSections.jsx`**
The homepage sections below the subjects (how it works, progress, the timer intro) and the footer with the privacy notice, "Download my data" and "Reset saved data".

**`components/Pomodoro.jsx`**
A study timer with focus and break modes, plus a music player: five ad-free tracks from Pixabay in `public/music` (artists credited on screen), and rain and brown noise generated in the browser.

## Development

### Prerequisites

* Node.js (version 20 or later recommended)
* npm

### Installation

Clone the repository:

```bash
git clone https://github.com/DenvaBeaubrun/Studyo.git
```

Navigate into the project:

```bash
cd Studyo
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Vite will provide a local development URL in the terminal.

## Build

To create a production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## Deployment

Every push to `main` automatically builds the app and deploys it to GitHub Pages through the workflow in `.github/workflows/deploy.yml`.

## Project Status

Studyo was developed for **CISC 4900**. **Version 1.0.0** (December 11, 2026) is the course release; see `CHANGELOG.md` for everything in it.

**Working now:** subject/class organization, notes upload (`.txt`/`.md`/`.pdf` or pasted text), messy-notes cleanup, automatic flashcard generation (including notes written as sentences), flashcard study mode with mastery tracking, quiz mode, the Match and Brain Fog games (with a timer on/off switch), adding, renaming and deleting subjects and classes, editing and deleting cards and sets (with a review step after every upload), studying only missed cards, quiz retries and score history, celebrations for mastered sets and high quiz scores, keyboard and screen-reader support on every study screen, saved progress between visits, "Download my data", "Import my data" and "Reset saved data", a privacy notice, dark mode, the Pomodoro timer with ad-free licensed music, and GitHub Pages deployment.

**Known limitations:**

* Flashcards are generated with text-pattern rules, not AI yet.
* PDF upload only works for PDFs that contain real text. Scanned PDFs (pictures of pages) and password-protected PDFs can't be read, and only the first 150 pages of a PDF are used. PDFs with two columns can come out in a jumbled order, so check the text before generating.
* Data is saved in your browser only. It doesn't sync between devices, clearing site data erases it, and very large sets can fill the browser's storage (the app shows a warning if saving fails).
* Importing replaces everything on the device; it doesn't merge two sets of data.
* Deleting can't be undone (it always asks first). "Download my data" is the way to keep a backup.
* Only full quizzes are saved to the score history, and only the last 5 per set.

## Future Development

* AI-powered flashcard and quiz generation (Claude API via a secure server-side proxy)
* Reading scanned PDFs and images (OCR)
* Syncing data across devices (accounts and a database)
* Merging imported data instead of replacing it, and an undo for deletes
* More game modes (memory flip, speed round)

## Author

**Denva Beaubrun**

---

*Studyo — making study material easier to create, organize, and use.*
