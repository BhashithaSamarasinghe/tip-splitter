# Put the project on GitHub

## 1. Create a free account

Sign up at https://github.com.

## 2. Keep your email private (recommended)

Each commit records your email, and a public repository shows it to anyone.

1. On GitHub, open **Settings > Emails** and turn on **Keep my email addresses private**.
2. Copy the `...@users.noreply.github.com` address shown there.
3. In this project folder, use it and rewrite the first commit:

```powershell
git config user.email "PASTE-YOUR-NOREPLY-ADDRESS"
```

```powershell
git commit --amend --reset-author --no-edit
```

Only run the second command before your first push, while there is just one commit.

## 3. Create the repository

1. Go to https://github.com/new.
2. Name it `tip-splitter`.
3. Choose **Public** (needed for free GitHub Pages).
4. Do **not** add a README, .gitignore or license. The project already has files.
5. Click **Create repository**.

## 4. Turn on GitHub Pages

In the repository: **Settings > Pages > Build and deployment > Source: GitHub Actions**.

Do this before the first push, or the `deploy` job will fail. If it already failed, change the setting, then open the run in the **Actions** tab and choose **Re-run failed jobs**.

## 5. Push the code

Replace `YOUR-USERNAME`:

```powershell
git remote add origin https://github.com/YOUR-USERNAME/tip-splitter.git
```

```powershell
git push -u origin main
```

A browser window may ask you to sign in to GitHub.

## 6. Watch it run

Open the **Actions** tab. When all three jobs are green, your site is at:

`https://YOUR-USERNAME.github.io/tip-splitter/`
