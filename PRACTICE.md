# FNC Nutrition — Git Mission Workbook

Practice Git on a real project, in your own terminal. Work top to bottom — each
mission builds on the last. Type every command yourself; that's how it sticks.

**Setup once:**
1. Open this folder in VS Code (File → Open Folder → `fnc-practice`).
2. Open the terminal (Terminal → New Terminal). Make sure it says `.../fnc-practice`.
3. Open `index.html` in your browser so you can see your changes as you go.

Each mission has: **Goal**, **Do this**, **Check** (what you should see), and
**Stuck?** (the answer). Try before peeking.

---

## Mission 1 — Start the repository

**Goal:** put this project under Git and make your first commit.

**Do this:**
```bash
git --version                       # confirm Git is installed
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
git init
git status                          # everything shows as untracked
git add .
git commit -m "Initial commit: FNC landing page"
```

**Check:** `git log --oneline` shows one commit. `git status` says
"working tree clean".

**Stuck?** If commit is refused asking who you are, you skipped the two
`git config` lines.

---

## Mission 2 — Staging discipline + .gitignore

**Goal:** learn to stage on purpose, and keep junk out of Git.

**Do this:** make two unrelated edits.
- In `css/style.css`, change `--acc: #e8622c;` to `--acc: #ff6a3d;` (brighter orange).
- In `index.html`, change the hero `<p>` text to anything you like.

Now commit **only** the CSS change:
```bash
git status                          # both files modified
git add css/style.css
git commit -m "Brighten accent color"
git status                          # index.html is still modified
```

Create some junk, then ignore it:
```bash
# make a fake build file and a log
echo "noise" > debug.log
```
Create a file named `.gitignore` (in VS Code, or with the commands below) containing:
```
*.log
node_modules/
.env
```
Then:
```bash
git add .gitignore
git commit -m "Add gitignore"
git status                          # debug.log is gone from the list (ignored)
```

**Check:** `git status` never lists `debug.log`. `index.html` is still shown as
modified (you haven't committed it yet — that's on purpose).

**Stuck?** On macOS/Linux you can build the file with
`printf "*.log\nnode_modules/\n.env\n" > .gitignore`.

---

## Mission 3 — Commit the rest & read history

**Goal:** finish your changes and get comfortable reading the log.

**Do this:**
```bash
git commit -am "Update hero copy"   # -a stages modified tracked files
git log --oneline                   # short history
git log --stat                      # which files each commit touched
```

**Check:** you have 4 commits. Press `q` to leave the log view.

---

## Mission 4 — A feature branch (fast-forward merge)

**Goal:** build a feature without touching `main`, then merge it in.

**Do this:**
```bash
git switch -c feature-faq
```
Add a third FAQ item in `index.html` (copy one `<div class="q">...</div>` block
inside the `#faq` section and change its text). Then:
```bash
git add index.html
git commit -m "Add third FAQ item"
git switch main
git merge feature-faq               # fast-forward: main had no new commits
git log --oneline --graph
```

**Check:** `main` now has the new FAQ item. The merge said "Fast-forward".

**Stuck?** `git branch` shows which branch you're on (`*` marks it).

---

## Mission 5 — A three-way merge

**Goal:** see a real merge commit when both branches moved.

**Do this:**
```bash
git switch -c feature-badge
```
In `index.html`, add a line under the price, e.g.
`<p class="note">Free shipping over 5 000 DA</p>`. Commit it:
```bash
git commit -am "Add shipping note"
git switch main
```
Now change something **else** on main — in `js/main.js`, change the cart text
`"Cart: "` to `"Your cart: "`. Commit it:
```bash
git commit -am "Reword cart label"
git merge feature-badge             # both sides moved -> merge commit
git log --oneline --graph
```

**Check:** the graph splits and rejoins; there's a "Merge branch 'feature-badge'"
commit.

---

## Mission 6 — Create and resolve a conflict

**Goal:** the one everyone fears. Make it happen on purpose, then fix it.

**Do this:**
```bash
git switch -c feature-headline
```
In `index.html`, change the hero `<h1>` to `<h1>Fuel your training.</h1>`. Commit:
```bash
git commit -am "New headline A"
git switch main
```
On main, change the **same** `<h1>` line to `<h1>Push your limits.</h1>`. Commit:
```bash
git commit -am "New headline B"
git merge feature-headline          # CONFLICT
```
Open `index.html`. You'll see:
```
<<<<<<< HEAD
<h1>Push your limits.</h1>
=======
<h1>Fuel your training.</h1>
>>>>>>> feature-headline
```
Edit it to the final line you want (keep one, or combine), and **delete the three
marker lines**. Then:
```bash
git add index.html
git commit -m "Merge headline, keep final wording"
```

**Check:** `git status` is clean, no `<<<<<<<` left in the file. Reload the page —
your chosen headline shows.

**Stuck?** To bail out and try again: `git merge --abort`.

---

## Mission 7 — Connect to GitHub

**Goal:** push your project to a remote.

**Do this:** create a new **empty** repo on github.com (no README). Then:
```bash
git remote add origin https://github.com/YOUR-NAME/fnc-practice.git
git remote -v
git push -u origin main
```

**Check:** refresh the GitHub page — your files are there. `-u` means next time
you can just type `git push`.

**Stuck?** If push asks for a password, use a Personal Access Token (GitHub →
Settings → Developer settings → Tokens), not your account password.

---

## Mission 8 — The fetch / pull workflow

**Goal:** practice pulling a teammate's change (you'll play the teammate).

**Do this:** on github.com, edit `README.md` directly in the browser and commit
(this simulates someone else pushing). Back in your terminal:
```bash
git fetch origin
git log main..origin/main --oneline     # what's new on the remote
git diff main origin/main               # review before merging
git merge origin/main                   # or: git pull origin main
```

**Check:** your local `README.md` now has the change you made on GitHub.

---

## Mission 9 — Undoing things

**Goal:** the three ways to go back.

**Revert (safe, for shared history):**
```bash
git log --oneline
git revert <hash-of-any-commit>     # creates a new commit that undoes it
```

**Soft reset (fix the last commit):** make a tiny change, commit it as `"wip"`,
then:
```bash
git reset --soft HEAD~1             # undo commit, keep changes staged
git commit -m "A proper message"
```

**Hard reset (throw work away — careful):** make a change you don't want, then:
```bash
git reset --hard HEAD              # discard uncommitted changes
```

**Recover with reflog:** if you ever reset too far:
```bash
git reflog                          # find the lost commit's hash
git reset --hard <that-hash>
```

**Check:** after revert, the change is undone but still in history. After soft
reset, your files were never lost.

---

## Mission 10 — Rewriting history

**Goal:** amend, reword, and remove a secret.

**Amend the last commit message:**
```bash
git commit --amend -m "A clearer message"
```

**Amend to add a forgotten file:** edit a file, then:
```bash
git add .
git commit --amend --no-edit        # folds it into the last commit, same message
```

**Reword / squash older commits:**
```bash
git rebase -i HEAD~3
```
In the editor: change `pick` to `reword` to fix a message, or to `squash` to fold
a commit into the one above it. Save and close.

**Remove a committed secret (important real-world skill):**
```bash
# oops — commit a fake secret
echo "API_KEY=sk_live_fake123" > js/config.js
git add js/config.js
git commit -m "Add config (oops, has a key)"
```
Deleting it now isn't enough — it stays in history. Scrub it from every commit:
```bash
# modern tool (install once: pip install git-filter-repo)
git filter-repo --path js/config.js --invert-paths

# built-in fallback if you can't install filter-repo:
git filter-branch --index-filter 'git rm --cached --ignore-unmatch js/config.js' --prune-empty -- --all
```

**Check:** `git log --stat` shows no commit mentioning `js/config.js` anymore.

> ⚠️ Only rewrite history that you haven't shared. On a real shared repo, never
> rebase or filter branches other people are using.

---

## Capstone — ship a feature end to end

Put it all together, the way you would at work:

1. `git switch -c feature-newsletter`
2. Add a simple email signup form to `index.html` (and style it in `css/style.css`).
3. Make 2–3 small commits as you go.
4. `git rebase -i` to squash them into one clean commit.
5. `git switch main`, then `git merge --no-ff feature-newsletter` (keep the merge
   visible).
6. `git push`.
7. Delete the branch: `git branch -d feature-newsletter`.

If you can do the capstone without looking anything up, you've got the
fundamentals from the whole course. N­ice work.

---

### Quick reference

| Task | Command |
|---|---|
| Stage all | `git add .` |
| Commit tracked changes | `git commit -am "msg"` |
| New branch + switch | `git switch -c name` |
| Merge | `git merge name` |
| Undo last commit, keep changes | `git reset --soft HEAD~1` |
| Fix last commit | `git commit --amend` |
| See history | `git log --oneline --graph` |
| What changed | `git status` / `git diff` |
