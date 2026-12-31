# Audiobooks: from text to chanhdao.vn

How the books of the library are read aloud and put online. Written to be followed
step by step, by a person or an AI model. Do the steps in order, compare what you see
with what is written here, and stop where it says so.

**The usual task is [Publish finished books](#publish-finished-books).** The other
sections are for when something else is asked, or something is wrong.

## How it works

Two computers: **the NUC reads** the books aloud, and **this computer** (the owner's laptop)
checks, repairs and publishes them. The NUC is reached as `ssh nuc`, with a key; the project
there is in `Github/chanhdao-fe` under the home folder.

1. **The batch** (`scripts/generate-audiobooks.py`) reads one book after another aloud, on
   the NUC, and saves an MP3 and the time of every sentence in `audio/` there. It runs
   for weeks in the background. Git ignores `audio/`.
2. **Bringing books back** (`scripts/pull-audio.py`) copies the books the NUC has finished
   into `audio/` here. Only whole books come, and a chapter that matches its text here is
   never overwritten, so repairs made here stay.
3. **Publishing** (`scripts/publish-audiobooks.py`) uploads a finished book to Cloudflare
   R2, served at `https://audio.chanhdao.vn`, and writes it in the list
   `app/data/library-audio.json`. That small file is all that git and the site build see.
4. **The site** offers audio for the chapters on that list, once the list is committed and
   pushed to `main`. Every push to `main` deploys chanhdao.vn. A new audiobook then shows by
   itself wherever books can be listened to: in the "Sách nói" band on the home page and in
   the library, under the "Có bản nghe" button of the shelf, with headphones on its cover, and
   with "Nghe sách" on its own page. Nothing has to be added by hand.

Both scripts can be run again at any time. They skip what is done and carry on where
they stopped, so after an interruption the answer is always: run the same command again.

## Rules

- Run every command from the main folder of the project. The commands work in PowerShell
  and in Bash.
- Never start the batch on this computer (`--start`). It runs on the NUC.
- Never open, print, copy or commit `.env.audio`. It holds the key to the storage, and
  stays on this computer.
- Never delete or move anything in `audio/`. It holds weeks of work.
- Never edit `app/data/library-audio.json` by hand. Only the script writes it.
- Commit only `app/data/library-audio.json`. Other changed files belong to someone else:
  leave them alone, and never use `git add .` or `git commit -a`.
- Do not change the scripts, the voice or its settings. A book must sound the same from
  the first chapter to the last.
- Pushing to `main` changes the live site. Do it only when the owner asked for it in this
  task, or says yes to step 6.
- If a message is not in this document, copy it into your answer, stop, and ask.

Vietnamese letters may look broken in the terminal. That is only the terminal: the files
are right.

## Publish finished books

### 1. Bring the finished books here and see what is ready

```
.venv-tts/Scripts/python.exe scripts/pull-audio.py
.venv-tts/Scripts/python.exe scripts/publish-audiobooks.py status
```

The first command copies the books the NUC has finished; it lists them, or says `Nothing new`.
The second prints the books in groups:

| Group | What to do |
| --- | --- |
| `Published` | Nothing. |
| `Published, but its audio changed since: publish again` | Publish it again, like a new book. |
| `Finished, ready to publish` | These are the books for this task. |
| `Being read` | Not yet. Never try to publish part of a book. |

`The batch that reads the books aloud is NOT running` is expected: it runs on the NUC. Look
at it there with `… pull-audio.py --status`, and if it is not running, see
[The batch](#the-batch).

If nothing is ready, say so and stop.

### 2. Make sure git is ready

```
git branch --show-current
git fetch origin
git log --oneline origin/main..HEAD
git log --oneline HEAD..origin/main
git ls-tree --name-only origin/main app/composables/useNarration.ts
git status --short app/data/library-audio.json
```

Expected, in this order: `dev`; nothing; nothing; nothing; `app/composables/useNarration.ts`;
nothing.

- Another branch than `dev`, or any commits in the two lists: stop and ask. Pushing would
  put someone's unfinished work online, or fail.
- The file name does not appear: the player itself is not live yet. Stop and ask.
- `app/data/library-audio.json` is listed as changed: someone published before you and did
  not commit. Carry on; it goes into the same commit. Name those books in your report too.

### 3. Upload

Use the names (slugs) that step 1 printed first on each line. Up to ten books at once:

```
.venv-tts/Scripts/python.exe scripts/publish-audiobooks.py publish <book> <book>
```

This takes from a few seconds to several minutes per book. Give the command the longest
time limit you can (10 minutes). If the limit ends it, run it again.

Good, for every book:

```
kinh-kim-cang-duy-luc: 33 chapters, 40 min, 14 MB
  [1/33] …: uploaded, 0.4 MB
  Reading everything back from https://audio.chanhdao.vn …
  kinh-kim-cang-duy-luc is on the list now: library-audio.json
```

and at the end `Done. Readers see new books after …`. The script has then read every
chapter back from the public address. If it prints `PROBLEM:` instead, see
[Problems](#problems). Nothing is put on the list for a book that has a problem.

### 4. Pick samples to listen to

The script checks that the files are complete. Only a person can hear whether they sound
right. For every new book, prepare three links:

- the first chapter;
- a chapter that the batch had doubts about, if there is one: `pull-audio.py` prints them,
  and they are in `audio/_batch.nuc.log`, in lines with `LISTEN <book>/`. Such a line quotes
  the words to listen for;
- a chapter with a mantra, a poem or many Sanskrit names, if there is one, or else the
  longest chapter.

A link is `https://audio.chanhdao.vn/<book>/<chapter>.<file>.mp3`, with `<chapter>` and
`<file>` as in `app/data/library-audio.json`.

### 5. Test

```
node --test "tests/*.test.ts"
.venv-tts/Scripts/python.exe scripts/publish-audiobooks.py check
git diff --stat app/data/library-audio.json
```

Expected: `fail 0`; `Everything on the list can be played.`; and only added lines (`+`) for
the new books. Do not run `npm run build`: the deploy does that, and stops by itself if the
list is broken.

### 6. Ask for the go-ahead

Skip this step only if the owner already said, in this task, to put the books online
without listening first. Otherwise send the names of the books and the links of step 4,
and ask:

> These books are uploaded but not visible on chanhdao.vn yet. May I commit the list and
> push it to `main`, which puts them online?

Wait for the answer. If a chapter sounds wrong, see [Read a chapter again](#read-a-chapter-again).
To go on without that book, take it off the list: `… publish-audiobooks.py unpublish <book>`.

### 7. Put it online

```
git add app/data/library-audio.json
git commit -m "Publish audio: <book>, <book>" -- app/data/library-audio.json
git show --stat --oneline HEAD
git push origin dev
git push origin dev:main
```

`git show` must list one file only, `app/data/library-audio.json`. If it lists more, do not
push: stop and ask. If a push is refused, do not force it: stop and ask.

### 8. Check the live site

The deploy takes about 6 minutes. Then:

```
.venv-tts/Scripts/python.exe scripts/publish-audiobooks.py check --site
```

Good: `Everything on the list can be played. https://chanhdao.vn offers it.`

`https://chanhdao.vn does not offer the audio of … yet` means the deploy is not finished.
Try again every 3 minutes, up to 20 minutes after the push. If it still says so, look at the
result of the deploy:

```
gh api repos/skill-wanderer/chanhdao-fe/commits/main/check-runs --jq ".check_runs[] | [.name, .status, .conclusion] | @tsv"
```

If it failed, the previous version of the site is still online and nothing is broken for
readers. Stop and tell the owner.

### 9. Report

Say in a few lines: which books are online now, with their links
(`https://chanhdao.vn/thu-vien/<book>`); whether the batch on the NUC is running, and how many
days it says are left; any `LISTEN` or `FAILED` lines; and anything you had to skip.

## The batch

It runs on the NUC only, as a service called `audiobooks`, which also starts by itself when
the NUC is switched on. These commands are typed on this computer:

```
.venv-tts/Scripts/python.exe scripts/pull-audio.py --status
ssh nuc "systemctl --user start audiobooks"
ssh nuc "systemctl --user stop audiobooks"
ssh nuc "systemctl --user restart audiobooks"
```

- `start` carries on where the last run ended. When everything is read, the batch ends by itself.
- `stop` and `restart` lose only the sentences being read at that moment. Stop it only when
  asked, or when this document says so. After `stop` it stays stopped until `start`, or until
  the NUC is restarted. To keep it off after a restart too:
  `ssh nuc "systemctl --user disable --now audiobooks"`, and `enable --now` to bring it back.
- Never start it any other way, such as with `--start`. The service sets
  `OPENBLAS_NUM_THREADS=1` and `OMP_NUM_THREADS=1`: without them every worker grabs all cores,
  and several workers together are slower than one. 4 workers were the fastest.
- It runs at the lowest priority, so the NUC can do other work meanwhile.
- It reads the shortest books first.
- New and corrected books must be pushed to `main`. `pull-audio.py` then gives them to the
  NUC, and after a `restart` the batch sees them. A corrected chapter is read again, comes back
  with `pull-audio.py`, and step 1 lists its book under `publish again`.

What `--status` can say:

| Message | Meaning |
| --- | --- |
| `The batch is running.` | All is well. `reading …` lines show what it is doing. |
| `The batch is not running.` | Start it, unless the owner stopped it on purpose or it has read everything. |
| `FAILED <book>/<chapter>: …` | That chapter failed three times and the batch went on. Restart the batch once: that tries it again. If it fails again, stop and report the line. |

The details are in `audio/_batch.log` on the NUC; `pull-audio.py` copies it here as
`audio/_batch.nuc.log`. Lines with `DONE`, `BOOK_COMPLETE` and `LISTEN` are normal, and so is
`STOPPED with Ctrl+C`: that is what `stop` and `restart` leave.

### Read a chapter again

For a chapter of a finished book that sounds wrong although its text is right. This is a
repair, so it is done on this computer, without `--start`:

```
.venv-tts/Scripts/python.exe scripts/generate-audiobooks.py --books <book> --redo <book>/<chapter>,<book>/<chapter>
```

It reads only those chapters, in this window, and ends. Publish the book again afterwards.
`pull-audio.py` does not undo it. If it sounds wrong a second time, reading it again does
not help: tell the owner which words are wrong.

Do not read `phat-hoc-pho-thong-quyen-3/kinh-dai-bat-nha-toat-yeu` or
`phat-hoc-pho-thong-quyen-3/phan-chanh-ton` again. Their Heart Sutra mantra was repaired by
hand on 2026-12-30, and reading them again would undo it.

## Problems

Messages that begin with `PROBLEM:`, and what to do.

| Message | What to do |
| --- | --- |
| `… is not finished: … chapters have no audio that matches their text` | Leave this book out. The batch will finish it. |
| `PROBLEM: ssh nuc failed …` | The NUC is off or out of reach. Check that it is on. If it is, stop and report. |
| `WARN ssh nuc failed …` | The copying went on. Report the line. |
| `PROBLEM: the copy stopped after …`, `… arrived damaged` | Run `pull-audio.py` again. After three times, stop and report. |
| `… Check the internet connection, then run the same command again` | Do that. After three times, stop and report. |
| `There is no such book in the library` | A typing mistake. Copy the name from `status`. |
| `… was uploaded but cannot be played yet, so it is not on the list` | Wait 5 minutes and publish the book again. If it stays, stop and report. |
| `The storage refused … (RequestTimeTooSkewed)` | The clock of the computer is wrong. Tell the owner. |
| `The storage refused …`, `Cloudflare refused …` | The key has expired or was changed. Only the owner can fix that. Stop. |
| `.env.audio is missing`, `CLOUDFLARE_… is missing` | Only the owner has the key. Stop, and do not look for it elsewhere. |
| `library-audio.json is broken` | Run the `git checkout` command that the message gives, then publish the books again that were not committed. |

Other messages:

| Message | What to do |
| --- | --- |
| `The batch is not running.` right after you started it | Run `ssh nuc "journalctl --user -u audiobooks -n 20"`, copy those lines into your answer, and stop. |
| `A batch is running already.` | Good. Do not start a second one. |
| `ffmpeg was not found`, `The voice is not installed for this Python` | You used another Python, or the computer changed. Use the exact commands of this document. If it stays, stop. |
| `STOPPING the disk of … is almost full` in the log | The batch stops below 10 GB of free space. Tell the owner. Do not delete anything yourself. |
| The site build says `has audio for … chapter(s) it does not have` | A chapter was renamed. When the batch has read it under its new name, publish the book again. |

**To take a book offline quickly**, for example because something was read wrongly:
`… publish-audiobooks.py unpublish <book>`, then steps 7 and 8. The files stay in the storage,
so publishing it again takes seconds.

## Changing the scripts or the player

This is not part of the usual task. The tests need neither the voice nor the internet:

```
python tests/test_audiobooks.py
node --test "tests/*.test.ts"
```

| File | What it does |
| --- | --- |
| `scripts/export-library-text.mjs` | Writes the text of all books to `audio/_text.json`, without a site build |
| `scripts/audiobook_text.py` | Turns a chapter into the sentences to read; knows whether audio is finished |
| `scripts/generate-audiobooks.py` | The batch |
| `scripts/pull-audio.py` | Copies the books the NUC has finished to the computer that publishes |
| `scripts/publish-audiobooks.py` | Storage, the list, and checks. `setup` made the storage; it is done |
| `app/data/library-audio.json` | The list: per chapter the version of its files, and its length in seconds |
| `build/library/narration.ts` | Checks the list and adds it to the books when the site is built |
| `app/composables/useNarration.ts` | The player: sound, connection problems, next chapter, sleep timer |
| `app/utils/narration.ts` | Finds the words being read in the text of the page |
| `app/components/library/Player.vue` | What the player looks like |
| `app/composables/useBookListening.ts` | What "Nghe sách" does outside the reader: start, go on where they stopped, pause |
| `app/components/library/ListenShelf.vue` | The "Sách nói" band on the home page and in the library |
| `app/composables/useReadingState.ts` | Finished chapters: reading and listening count the same |

Cloudflare: the bucket is `chanhdao-audio`, with the domain `audio.chanhdao.vn`. Files never
change under one address: new audio gets a new name, so nobody hears an old copy. The whole
library will be about 1,200 hours and 26 GB.
