# The pipeline, explained

The whole pipeline is one file: [.github/workflows/ci-cd.yml](../.github/workflows/ci-cd.yml). GitHub runs any workflow file in that folder.

## When it runs

| Event | test | build | deploy |
|---|---|---|---|
| Pull request to `main` | yes | yes | no |
| Push or merge to `main` | yes | yes | yes |
| "Run workflow" button on `main` | yes | yes | yes |

## The jobs

**test** downloads your code (`checkout`), installs Node.js (`setup-node`), then runs `npm run lint` and `npm test`. A command that fails stops the job.

**build** runs only if `test` passed (`needs: test`). It creates `dist/` and uploads it as an artifact. Each job starts on a fresh machine, which is why it downloads the code again.

**deploy** takes that artifact and publishes it to GitHub Pages. The `if:` line stops pull requests from changing the live site.

## Security settings

`permissions` gives the workflow read access only. The `deploy` job alone gets the extra rights needed to publish.

## The version stamp

GitHub provides the commit ID in `GITHUB_SHA`. The build writes its first 7 characters into the page footer, so you can confirm which commit is live.

## When something fails

1. Open the **Actions** tab and click the red run.
2. Click the red job, then the red step, and read the log.
3. Run the same command on your computer, fix it and push again.
