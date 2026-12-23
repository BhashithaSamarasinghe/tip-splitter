# CI/CD concepts

## The problem

Without automation, you test by hand, build by hand and copy files to a server by hand. Steps get forgotten and broken code reaches users.

## CI: Continuous Integration

Every time you push code, a machine **checks it automatically**: lint, test, build. You learn within minutes if something broke.

## CD: Continuous Delivery or Deployment

- **Continuous Delivery:** the app is always ready to release, and a person presses the button.
- **Continuous Deployment:** every change that passes the checks is released automatically.

This project does **continuous deployment**.

## Words you will see in GitHub Actions

| Word | Meaning |
|---|---|
| Workflow | The whole pipeline, written in a YAML file |
| Trigger (`on`) | The event that starts it, such as a push |
| Job | A group of steps that runs on one machine |
| Step | One command or one action |
| Action (`uses`) | A ready-made step that someone else wrote |
| Runner | The temporary computer that runs a job |
| Artifact | Files passed from one job to another |
| `needs` | "Run this job only after that one succeeds" |
