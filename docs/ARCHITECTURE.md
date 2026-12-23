# Architecture

GitHub displays the diagrams below automatically.

## System overview

```mermaid
flowchart LR
    Dev["Your computer<br/>code + Git"] -->|git push| Repo["GitHub repository"]
    Repo -->|triggers| Test

    subgraph Actions["GitHub Actions"]
        Test["test job<br/>lint + tests"] -->|passes| Build["build job<br/>creates dist/"]
        Build -->|artifact| Deploy["deploy job<br/>main branch only"]
    end

    Deploy -->|publishes| Pages["GitHub Pages<br/>web hosting"]
    User["Visitor's browser"] -->|HTTPS| Pages
```

## What happens on a change

```mermaid
sequenceDiagram
    actor You
    participant GH as GitHub
    participant CI as Actions runner
    participant Web as GitHub Pages

    You->>GH: Push a branch and open a pull request
    GH->>CI: Run test and build
    CI-->>GH: Pass or fail
    You->>GH: Merge into main
    GH->>CI: Run test, build and deploy
    CI->>Web: Publish the new site
    Web-->>You: Site shows the new commit ID
```

## Parts

| Part | Role | Cost |
|---|---|---|
| Git | Tracks changes on your computer | Free |
| GitHub repository | Stores the code online | Free |
| GitHub Actions | Runs the pipeline | Free for public repositories |
| GitHub Pages | Hosts the website | Free for public repositories |

The app runs entirely in the visitor's browser, so there is no backend server or database.
