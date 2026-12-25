# Security policy

Mindworks is a local, single-user app: it runs on your own machine, has no login, and stores progress in a SQLite file under `data/`. The main things worth protecting are that file, your Anthropic API key in `.env.local`, and the `offline-files` route that serves downloaded files from `offline/`.

## Reporting a vulnerability

Please report security problems privately through GitHub: open the repository's **Security** tab and choose **Report a vulnerability**. Do not open a public issue for them.

Include what you found, how to reproduce it, and what an attacker could do with it. You should get a first reply within a week.

## Supported versions

Only the latest commit on `main` gets fixes.
