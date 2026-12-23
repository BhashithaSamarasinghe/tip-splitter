# Tip Splitter: learn CI/CD with GitHub Actions

A tiny web app with a complete pipeline that tests, builds and publishes it. Everything used here is free.

## Read in this order

1. [CI/CD concepts](docs/1-concepts.md)
2. [Architecture diagram](docs/ARCHITECTURE.md)
3. [Put the project on GitHub](docs/2-github-setup.md)
4. [The pipeline, explained](docs/3-pipeline.md)
5. [Which languages can I use?](docs/4-languages.md)
6. [Practice exercises](docs/5-exercises.md)

## Run it on your computer

You need [Node.js](https://nodejs.org) 22 or newer and [Git](https://git-scm.com). There are no packages to install.

| Command | What it does |
|---|---|
| `npm run lint` | Checks every JavaScript file for syntax errors |
| `npm test` | Runs the tests |
| `npm run build` | Creates the website in `dist/` |
| `npm start` | Serves `dist/` at http://localhost:3000 |

## Project layout

```
.github/workflows/ci-cd.yml   the pipeline
src/                          the web app
tests/                        automated tests
scripts/                      lint, build and local server
docs/                         the guide
```
