# Practice exercises

Do these after the first successful deploy.

## 1. Ship a change

Change the heading in `src/index.html`, then:

```powershell
git commit -am "Change heading"
```

```powershell
git push
```

Watch the **Actions** tab, then reload your site. The version in the footer should change.

## 2. Break a test on purpose

```powershell
git switch -c break-test
```

In `tests/calc.test.js`, change `perPerson: 55` to `perPerson: 50`, then:

```powershell
git commit -am "Break a test"
```

```powershell
git push -u origin break-test
```

Open a pull request on GitHub. `test` turns red, and `build` and `deploy` do not run. Fix the number, commit, push, and watch it turn green.

## 3. Protect main

In **Settings > Rules > Rulesets**, create a branch ruleset for the default branch that requires a pull request and the `test` status check. Broken code can no longer be merged.

## 4. Next steps

- Add a real linter such as ESLint (this adds an `npm ci` step).
- Test on several Node.js versions with a `strategy.matrix`.
- Add a status badge to the README.
- Put the app in a Docker container and build it in the pipeline.
