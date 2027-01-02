<div align="center">

# capi

![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

</div>

## <div align="center">About the Project</div>

**capi** is a Turkish-language study app for reviewing biology, chemistry, physics, math, German, Turkish literature, English, history, and geography with short, interactive quizzes, and for preparing for the TÜBİTAK Science Olympiad in computer science. Choose a subject, pick the written exam you are studying for (*1. Dönem 1. Yazılı* or *1. Dönem 2. Yazılı*), practice across all its topics or focus on one, and review explanations after each answer.

The site is at **[capi.ahmo.dev](https://capi.ahmo.dev/)**. Its old address, `ahmojunior.github.io/capi`, redirects there.

## <div align="center">Features</div>

### Flexible Practice
Start a mixed round or choose a specific topic. Each round contains up to 10 questions, and questions you miss or have not seen are more likely to appear in future rounds.

### Multiple Question Types
Practice with multiple-choice, fill-in-the-blank, true/false, matching, ordering, and open-ended written questions. Many math and physics questions come with a figure, graph, or data table. Every answer includes feedback and an explanation.

### German Practice
For the first exam the German course follows the *Essen und Trinken* unit: food vocabulary and articles, plurals, meals, likes and dislikes, shopping, prices, and recipes. For the second exam it follows the *Besondere Tage* unit: seasons, months, ordinal numbers and dates, *im / am / um / von … bis*, birthdays and parties, invitations and replies, holidays, congratulations, the modal verb *wollen*, and the school festival. All sentences and texts of the second exam are written for the app; they practise the coursebook's vocabulary and structures without copying its texts, exercises, or pictures. Besides the usual question types it adds two Duolingo-style exercises:

- **Sentence building:** tap word blocks to build a sentence. The bank includes distractor blocks, a used block leaves an empty space behind, and other correct word orders are accepted too.
- **Listening:** a German text is read aloud (normal or slow) without showing it, and the student types the amounts they hear as digits, for example *zweihundert* → 200. Each box is checked separately, and the text appears after answering. Without speech support the text is shown instead.
- **Tile matching:** match pictures or words in a two-column grid. Correct pairs turn green right away, wrong pairs flash red and shake so the student can try again, and the question counts as correct once every pair is found.

The second exam is full of **illustrations**: Mikey acts out the verbs (*einladen*, *backen*, *den Tisch decken*, *Schi fahren* …), and seasons, food, holidays, calendar pages, and clocks have their own drawings. They appear in lessons, on flip cards, in questions, as picture choices, and in tile matching. They are drawn for the app as SVG in `docs/pics.js`, so they stay sharp on every screen and work in dark mode.

The first German exam also has a **★ Altın Sorular** (golden questions) topic with the questions the teacher announced for the exam: a recipe with its ingredients and key verbs, *Was kostet / Was kosten*, *gerne / nicht gerne*, and breakfast and favorite food. It sits at the top of the topic list with its own lesson, and its questions carry an *Altın soru* badge in mixed rounds too. The second exam has a *Yazılı Provası* topic there instead, with exam-style fill-in, reading, and writing questions.

German words in questions have **word hints**: words found in the German glossary are underlined with a dotted line, and tapping one opens a small pop-up with its meaning (nouns with their article) and a button to hear it. To avoid giving answers away, hints are hidden in questions that ask for a meaning and for words whose meaning appears in the question or its choices. The glossary lives in `docs/glossary-alm.json` and maps lowercase words or two-word phrases to their meaning, written as `der Apfel · elma` for nouns; a question can turn hints off with `"nohint": true`.

German sentences can be played aloud with the speaker button, using the browser's built-in speech synthesis.

### Literature Practice
The Edebiyat (Turkish language and literature) course is built for the 10th grade first-term first written exam (Maarif Modeli, *Sözün Ezgisi*): literary periods, poetry and meter, rhyme and *redif*, *koşuk* and *sagu*, *koşma* and the *âşık* tradition, *türkü* and *mani*, Sufi poetry, folk tales, noun and adjective phrases, and spelling. Definitions follow the MEB textbook.

- **Yazılı Provası:** a topic at the top of the list with original questions modeled on the open-ended written exam format (word meaning from context, dating a poem, T diagrams, harmony, noun and adjective phrases, a storyboard, spelling), each with its poem or text and a lesson on how points are given. The texts are either public-domain folk poems (Yunus Emre, Köroğlu, Karacaoğlan, anonymous *türkü*s, *Alp Er Tunga Sagusu*) or written for the app, such as a *koşuk*-style poem, a *mani*, and the tale *Altın Başak*.
- **Open-ended questions:** the student writes the answer (or ticks *Cevabı kâğıda yazdım* after writing it on paper), then sees a model answer and the scoring checklist from the answer key. The student ticks the points the answer covers, and the question counts as correct at 70% of the points or more.
- **Word hints:** old words in poems such as *yad*, *arif*, *mihman*, or *felek* are underlined; tapping one shows its meaning. The glossary lives in `docs/glossary-edb.json`.

Poems keep their line breaks in question cards and lessons; lesson steps can show a poem with the `poem` field.

### English Practice
The English course follows the 10th grade MEB coursebook: *Revision 1* (people, countries and capitals, personality, jobs), *Revision 2* (homes and smart houses), and *Theme 1: School Life & Education*. Questions are written in English and explained in Turkish. Topics:

- **★ Word List:** the coursebook word list, from *capital* and *generous* to *empathy* and *abroad*, with definitions, Turkish meanings, and phrases such as *not my cup of tea* and *think globally, act locally*. It sits at the top of the topic list.
- **Vocabulary topics:** People and Places, Homes and Smart Houses, Types of Schools, School Life (facilities, clubs, exam anxiety, and the theme's social language such as *Rise and shine!*), and Global Citizens (Erasmus+, eTwinning).
- **Grammar topics:** Present Simple & Continuous, Adverbs of Frequency, Question Tags, *Must* and *Can't* for deductions, Object & Indefinite Pronouns, and Intonation.
- **Reading, listening, and writing:** short texts with True / False / Not Mentioned questions, listening questions with times and numbers read aloud in British English, sentence building from Turkish, and open-ended writing tasks (a profile, a dream school, smart houses) with a scoring checklist.

All texts are written for the app; they practise the coursebook's vocabulary and structures without copying its reading or listening texts. English words in questions have word hints from `docs/glossary-ing.json`.

### History and Geography (Second Exam)
**Tarih** and **Coğrafya** have content for the second written exam only, so tapping them opens their topics right away. Both are built from the 10th grade textbook pages and exam review videos, and each starts with a *Yazılı Provası* topic of source-based, open-ended questions with a scoring checklist.

- **Tarih:** state organisation, army and law in the Turkish-Islamic states, society, economy and land, Ahi organisation and towns, education, scholars, Sufism, art and architecture, views on the founding of the Ottoman state, and the Ottoman army and land system.
- **Coğrafya:** Earth's structure and plate tectonics, mountains and geological time, volcanism and rocks, faults and Turkey's landforms, weathering, rivers, karst, coasts, glaciers, wind and living things, landforms and human activity, and settlements (origins, types and functions). Some questions come with drawn figures such as fault blocks, valley profiles and intrusions.

### Computer Olympiad Practice
The **Bilgisayar Olimpiyatı** subject prepares students for the first-stage exam of the TÜBİTAK Science Olympiads in computer science (50 multiple-choice questions in 150 minutes, where four wrong answers cancel one right answer). It is not split into written exams: tapping the subject opens its topics right away. Topics follow the official syllabus:

- **★ Sınav Provası:** original questions in the style of the real exam (dice sums, word arrangements, grouping, greedy pairing, C code tracing, BFS layers), at the top of the topic list. Its lesson explains the exam format and how the net score is calculated.
- **Math:** counting (permutations, combinations, stars and bars, Stirling numbers, derangements), probability (including Bayes), number theory and number bases, and logic, relations, functions, polynomials, and logarithms.
- **General ability and algorithms:** rule-based arrangement puzzles, truth-teller puzzles, sequences, and step-by-step procedures such as stacks and queues, binary search, greedy choices, Huffman merging, and the Josephus problem.
- **Graph theory:** graph basics and representations, BFS and DFS, topological sorting, and strongly connected components, with drawn graphs (directed edges have arrowheads).
- **C programming:** operators, conditions and loops, arrays and matrices, functions and recursion, pointers and strings, bitwise operations, and structs, unions, enums, preprocessor commands, and files. Code is shown in a monospaced block that keeps its indentation and highlights keywords, strings, numbers, and comments.

Every question also has a **from-scratch explanation** for students who know nothing about the topic yet. After a wrong or skipped answer it opens under the choices: why the chosen answer does not work, the idea in everyday words, numbered steps with small tables, answers to questions the student is likely to have, and why the other choices are wrong. Collapsed *Sıfırdan* cards teach the concepts behind it, such as factorials, modular arithmetic, or pointers. After a correct answer the same explanation is one tap away (**Baştan anlat**), and it is also available in the list of missed questions at the end of a round. Lesson steps start with a plain-language introduction (*Basitçe*) and add a worked example and common questions.

At the end of each round the app also shows the net score (*Net = doğru − yanlış / 4*). All questions are written for the app; none are copied from past exams. Every C answer was checked by compiling and running the code with gcc, and every counting answer by brute force.

### Chemistry Practice (Second Exam)
The chemistry section of the second written exam covers the 10th grade topics from reaction types to the ideal gas equation: net ionic equations, the mole, balancing, stoichiometry, limiting reactants, yield and purity, properties of gases, units, gas laws, graphs and containers, and *PV = nRT*.

- **Yazılı Provası:** a topic at the top of the list with original open-ended questions in the style of the written exam (explaining a misconception, a table for the limiting reactant, finding the error in a solution, interpreting an experiment or a graph), graded step by step (see [Step-by-Step Grading](#step-by-step-grading)).
- **Figures:** pistons, rigid containers, *P–V* and *V–T* graphs, a barometer, and particle models are drawn for the app.

### Physics Practice (Second Exam)
**Fizik** has content for the second written exam only, so tapping it opens its topics right away. It covers the 10th grade topics from constant velocity to energy sources: average speed and average velocity, acceleration, graphs and equations of motion with constant acceleration, work, force–displacement graphs, power and electrical energy (kWh), forms of energy and their conversions, potential and kinetic energy, conservation of mechanical energy, and renewable and non-renewable sources. The topics follow MEB's topic and question distribution table for 2026–2027; free fall is not in this exam, and elastic potential energy is covered without its formula.

- **Yazılı Provası:** a topic at the top of the list with original multi-part questions in the style of the written exam (two vehicles meeting, finding the mistake in a velocity–time solution, testing a hypothesis about negative acceleration, comparing work and power, energy lost to friction, an electricity bill), graded step by step.
- **Figures:** position, velocity, acceleration and force graphs, tracks with hills, force diagrams, and energy chains are drawn for the app from the numbers in each question.

### Math Practice (Second Exam)
The math section of the second written exam covers the 10th grade topics from trigonometry to functions: right-triangle trigonometry and the unit circle, the sine and cosine theorems, angle bisectors, medians and area, two-way tables and relative frequency, reading charts and critiquing research claims, primes and prime factorization, number of divisors and perfect squares, GCD and LCM with word problems, divisibility, division and remainders, and functions (domain and range, zeros and sign, increasing and decreasing intervals, one-to-one, onto, odd and even).

- **Yazılı Provası:** a topic at the top of the list with original multi-part questions in the style of the written exam (bisector and median areas, two triangles sharing an angle, conditional relative frequency, cutting strips with a length limit, reading a function graph), graded step by step.
- **Figures:** triangles, the unit circle, bar charts, prime factor tables, mapping diagrams, and function graphs are drawn for the app from the numbers in each question.

### MEB-Style Questions (Second Exam)
The *Yazılı Provası* topics of chemistry, physics and math each include 18 questions tagged **MEB bu tarzı sever**. They are original questions written in the style of the sample exams published by MEB: a real-life scenario with a figure or table, a claim or proposal to evaluate, points shown for each part, and a scoring key that rewards the reasoning separately from the result. Chemistry also has tables to fill in, *true/false with a reason* questions, a graph to draw, and a research question with a testable hypothesis. When a drawing or a filled-in table is expected, the model answer shows it.

### Step-by-Step Grading

The 168 open-ended chemistry, physics and math questions are graded by the site, not by the student. The student solves the question on paper, then opens the steps one at a time and enters the results:

- **Boxes and tables:** numbers are typed into the solution line or the table. `5,2`, `5.2`, and `26/5` are the same answer, and each correct box earns its share of the points.
- **Decisions and reasons:** the student picks the correct justification. The other choices come from common mistakes, and picking one explains what is wrong with it.
- **Drawings:** the student draws on paper, then picks the matching graph or particle model.

Each step shows its points and the correct value right away, so one mistake does not carry over to the next step. The model answer opens at the end, and 70% of the points or more counts as correct. Literature and English writing tasks still use the scoring checklist, because free text cannot be graded reliably.

### Skipping Questions
Not sure about an answer? Leave the question blank with **Boş bırak**. The correct answer and explanation are shown right away, skipped questions do not lower your accuracy, and they come back more often in later rounds. Wrong and skipped questions can be repeated together at the end of a round.

### Topic Lessons
Every topic has a short, step-by-step lesson narrated by Mikey. Open it with the **Konu anlatımı** button next to a topic. The exam rehearsal topics (*Yazılı Provası* and *Sınav Provası*) do not show the button; their lessons stay in the lesson files, and removing a name from `LESSON_HIDDEN` in `index.html` brings the button back. Lessons borrow tricks from popular language apps to stay short and interactive:

- **Bite-sized steps:** each step opens one piece at a time; **Devam** reveals the next paragraph, formula, short list, or figure before moving on.
- **Flip cards:** two-column vocabulary tables become cards you tap to flip, with a picture on the front where there is one. German words can be played aloud.
- **Guess, then reveal:** in larger tables such as verb conjugations, only the first column is shown; tap a cell to check your guess, or use **Hepsini göster**.
- **Quick checks:** short questions appear inside the lesson with instant feedback and XP. They come from the step's `check` field or are generated from its vocabulary table, and **Devam** waits until you answer.
- **Final check and celebration:** each lesson ends with two questions from the topic's question bank and a summary of XP and accuracy. Finished lessons are marked with a check on the topic list, and the last screen leads straight into a practice round.

### Study Buddy
Mikey, a cheerful little mascot with a round golden head, joins every question and lesson across all subjects. It cheers when you get an answer right, gets sad when you miss one, stays calm when you skip, and celebrates answer streaks and finished rounds.

### Guest or Mikey's Lounge
Everyone starts as a guest, and the site never asks for a sign-in on its own. To use a **Mikey's Lounge** account, press **Giriş yap** next to *Misafir olarak çalışıyorsun.* at the bottom of the home page. A pop-up opens, and its sign-in button leads to the Lounge's own sign-in page, where the student types the same number and PIN; the PIN never reaches this site, and only the number and display name come back. Numbers that own a special Mikey in the Lounge see the same Mikey here. The sign-in is remembered in the browser until the student signs out, and progress is the same either way.

The special drawings and the list of who owns which one are not in this repository: they are loaded from the Lounge (`mikey.js` and `mikey.css`) only for signed-in students. If the Lounge cannot be reached, the regular Mikey appears.

### Disclaimer
When the site is opened in a new tab, a pop-up styled like a workplace safety sign appears: the capybara logo with a hand showing a red card, and the notice *Bu site yazılıya hazırlıkta birincil kaynak değildir!* Below it is a short legal disclaimer: the site is unofficial and not affiliated with any school, MEB, or TÜBİTAK, its content may contain errors, golden-question tags are only guesses, and it is provided as is. It closes with *Okudum, anladım* (or Esc) and does not appear again until the next visit.

### Progress Tracking
See your accuracy for each topic. Progress is saved in your browser, so it stays available on the same browser and device.

Browsers keep saved data per address, so progress made at the old address is carried over on the first visit to `capi.ahmo.dev`. The site opens `web/capi.html` from the [ahmotools](https://github.com/ahmojunior/ahmotools) repository, which is still served from `ahmojunior.github.io` and can read the old record, and that page sends it straight back in the `#` part of the address, which never reaches a server. Only a transfer the site started itself is accepted (a random code has to match), every value is checked, and counts are added to whatever the new address already has. If the old address cannot be reached, the app opens as usual, tries again on a later visit, and shows an **İlerlememi getir** button at the bottom of the home page. The old record is never deleted.

## <div align="center">Question Banks</div>

Each school subject has separate content for each written exam. The first exam's questions and lessons live in `docs/yazili-1/` and the second exam's in `docs/yazili-2/`. For the second exam, chemistry, physics, math, German, history, and geography have content; the biology, literature, and English files are still empty, so that exam shows *Yakında eklenecek* for them until questions are added. Physics, history, and geography have no first exam yet. Question `id`s must be unique across both exams, since progress is stored by `id`. Glossaries are shared by both exams.

First exam (*1. Dönem 1. Yazılı*):

- **Biology:** 90 questions across 4 topics
- **Chemistry:** 201 questions across 7 topics
- **Math:** 192 questions across 6 topics
- **German:** 212 questions across 8 topics
- **Literature:** 244 questions across 12 topics
- **English:** 234 questions across 12 topics

Second exam (*1. Dönem 2. Yazılı*):

- **Chemistry:** 241 questions across 12 topics
- **Physics:** 253 questions across 13 topics
- **Math:** 339 questions across 16 topics
- **German:** 228 questions across 11 topics
- **History:** 136 questions across 11 topics
- **Geography:** 149 questions across 13 topics

Computer Olympiad (*TÜBİTAK Bilim Olimpiyatları · 1. Aşama*), in `docs/olimpiyat/`:

- **Computer Olympiad:** 230 questions across 17 topics

Question banks live in `docs/yazili-<n>/questions-bio.json`, `questions-kim.json`, `questions-mat.json`, `questions-alm.json`, `questions-edb.json`, and `questions-ing.json` (the second exam also has `questions-fiz.json`, `questions-tar.json`, and `questions-cog.json`); the Computer Olympiad bank is `docs/olimpiyat/questions-bil.json`. A subject's `exams` list in `index.html` names the sections it has; subjects without one use the two written exams. Each entry includes an `id`, `unit`, `type`, question text (`q`), and explanation (`why`), plus fields specific to its question type:

| Type | Answer data |
| --- | --- |
| `mc`, `fill` | `choices` and a zero-based `answer` index |
| `tf` | Boolean `answer` (`true` or `false`) |
| `match`, `tiles` | `pairs`, each containing two values to match |
| `order` | `items` in the correct order |
| `build` | `words` in the correct order, optional distractor `extra` words, and optional `alt` word orders that also count as correct |
| `listen` | `tts` text read aloud and `blanks`, each with a `label` shown next to the box and a numeric `answer`; only digits are compared, so a time such as `7:30` also accepts `7.30` |
| `write` | `steps` (graded by the site, explained below) or `rubric`, a list of scoring points the student ticks (`t` text and `p` points); an optional `model` answer, and an optional `mfig` (figure) or `mtable` (table) shown with it |

Each entry in `steps` has a prompt `q`, its points `p`, and one of these:

- `f`: a line of text with the answers in braces, such as `"n = {1,5} mol"`. `{5,3~0,05}` allows a rounding margin, `{a|b}` lists alternatives, `{#CH₄O}` compares text instead of numbers, and `2^{4}` draws a raised exponent box. With `"any": true`, the boxes can be filled in any order.
- `t`: a table (`h` and `r`) whose cells can contain the same braces.
- `c`: choices, each a text or a figure, with the **correct one first** (they are shuffled on screen), and an optional `x` list explaining each wrong choice.

Any question can also carry an optional `fig` (a figure as a list of drawing commands), `table` (`h` for the header row and `r` for the rows), or `code` (a C program shown in a code block; `"mono": true` shows the choices in a monospaced font), a `gold` flag (`true` for golden exam questions), a `meb` flag (`true` shows the *MEB bu tarzı sever* tag), plus a `src` sentence shown in a card and a `tts` text that can be played aloud in the subject's language. In `build` questions, words other than nouns are stored in lowercase (in English, everything except `I` and proper nouns); the app capitalizes the first word of the sentence, and answers are compared without regard to case or punctuation. Figure coordinates are precomputed from the actual measurements given in each question.

Illustrations live in `docs/pics.js` and are used by name. A question's `pic` (such as `"pic": "backen"`) shows one under the question. In `mc` and `fill` choices and in `tiles` pairs, a text that starts with `pic:` (such as `"pic:sommer"`) is replaced by the picture. Besides the named scenes, `monat-3` draws a calendar page for a month, `datum-17-6` one for a date, and `uhr-14-00` a clock. A question or lesson step that names a picture that does not exist is skipped and listed as a loading error.

Topic lessons live next to them in `docs/yazili-<n>/lessons-bio.json`, `lessons-kim.json`, `lessons-mat.json`, `lessons-alm.json`, `lessons-edb.json`, `lessons-ing.json`, and for the second exam `lessons-fiz.json`, `lessons-tar.json`, and `lessons-cog.json`, keyed by topic name. Each step has Mikey's line (`say`) and a `title`, plus optional `poem`, `text`, `code`, `pages` (explained below), formulas (`f`), a bullet `list`, `fig`, `pic` (one picture name, or a list of `[name, caption]` pairs shown side by side), `table` (a two-column one can also carry `p`, one picture name per row), a `tip`, a mascot `mood`, and a quick `check` (a question with `q`, `choices`, a zero-based `answer`, and `why`; leave out `choices` and use a boolean `answer` for true/false). A check can also be a list of such questions.

`pages` explains one figure step by step: a list of `{fig, t, m}` where `fig` is the drawing, `t` is the caption and `m` (optional) is a list of math lines. Pages are stacked in the same spot, so the figure stays still while a different part lights up; the reader moves with Devam, the arrows, the dots or a swipe. In `t` and `m`, `{r:…}`, `{b:…}`, `{o:…}` and `{g:…}` color a word red, blue, orange or green to match the highlighted part, and `[[a||b]]` draws a stacked fraction. Figures use the same letters for thick lines (`hr`), shaded areas (`qr`), solid dots (`sr`) and labels (`tr`).

From-scratch explanations are optional and used by the Computer Olympiad. A subject's `explain` entry in `index.html` names a file such as `docs/olimpiyat/explain-bil.json` with two parts:

- `concepts`: concept cards keyed by id, each with a title (`t`) and a body (`b`), a list of paragraphs and tables.
- `questions`: explanations keyed by question `id`, each with an `idea`, a list of `steps` (texts and tables), and optional `wrong` (the reason a choice is wrong, keyed by its zero-based index in `choices`), `qa` (question and answer pairs), `tip`, and `base` (ids of the concept cards to show).

A lesson step can carry the same kind of content in `eli5`: `text` paragraphs, an example title (`ex`) with its `steps`, `qa`, and `base`. Tables use `h` and `r`, and text between backticks is shown as code. When the order of a question's `choices` changes, update its `wrong` keys too.

The app validates question, lesson, and explanation entries when loading them and skips invalid entries.

## <div align="center">Technology</div>

The app is built with plain **HTML, CSS, and JavaScript**. It has no build step or package dependencies; the question banks are loaded as JSON files. The interface adapts to small screens, supports light and dark themes, and respects reduced-motion preferences.

## <div align="center">Getting Started</div>

You need Python 3 to serve the app locally. From the project root, run:

```bash
python -m http.server 8000 --directory docs
```

Then open [http://localhost:8000](http://localhost:8000) in your browser. On Windows, use `py -m http.server 8000 --directory docs` if the `python` command is unavailable.

To try the sign-in locally, also run the Lounge with its emulators on port 5050 (see its README); on `localhost` the app always talks to that copy.

The app uses `fetch` to load the question banks, so it must be served over HTTP rather than opened directly as a local file.

## <div align="center">Project Structure</div>

```text
docs/
├── glossary-alm.json
├── glossary-edb.json
├── glossary-ing.json
├── img/
├── index.html
├── olimpiyat/
│   ├── explain-bil.json
│   ├── lessons-bil.json
│   └── questions-bil.json
├── pics.js
├── yazili-1/
│   ├── lessons-alm.json
│   ├── lessons-bio.json
│   ├── lessons-edb.json
│   ├── lessons-ing.json
│   ├── lessons-kim.json
│   ├── lessons-mat.json
│   ├── questions-alm.json
│   ├── questions-bio.json
│   ├── questions-edb.json
│   ├── questions-ing.json
│   ├── questions-kim.json
│   └── questions-mat.json
└── yazili-2/
    ├── lessons-alm.json
    ├── lessons-bio.json
    ├── lessons-cog.json
    ├── lessons-edb.json
    ├── lessons-fiz.json
    ├── lessons-ing.json
    ├── lessons-kim.json
    ├── lessons-mat.json
    ├── lessons-tar.json
    ├── questions-alm.json
    ├── questions-bio.json
    ├── questions-cog.json
    ├── questions-edb.json
    ├── questions-fiz.json
    ├── questions-ing.json
    ├── questions-kim.json
    ├── questions-mat.json
    └── questions-tar.json
```

<div align="center">
  <i>Study a little, learn a lot.</i>
</div>
