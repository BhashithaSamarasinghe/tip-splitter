# Which languages can I use?

Almost any. A pipeline only runs commands, so the stages stay the same and the commands change.

| Language | Setup action | Install | Test | Build |
|---|---|---|---|---|
| JavaScript / TypeScript | `actions/setup-node` | `npm ci` | `npm test` | `npm run build` |
| Python | `actions/setup-python` | `pip install -r requirements.txt` | `pytest` | often none |
| Java | `actions/setup-java` | (Maven does it) | `mvn test` | `mvn package` |
| C# / .NET | `actions/setup-dotnet` | `dotnet restore` | `dotnet test` | `dotnet publish` |
| Go | `actions/setup-go` | `go mod download` | `go test ./...` | `go build ./...` |
| Rust | preinstalled on runners | (Cargo does it) | `cargo test` | `cargo build --release` |
| PHP | `shivammathur/setup-php` | `composer install` | `vendor/bin/phpunit` | often none |

The pipeline file itself is written in **YAML**.

## Why this project uses JavaScript

- It runs in the browser, so free static hosting is enough.
- Node.js has a built-in test runner, so there is nothing to install.

## Hosting note

GitHub Pages serves only static files (HTML, CSS, JavaScript). A server program, such as a Python or Java API, needs a different host. Free tiers change often, so check current limits before choosing one.
