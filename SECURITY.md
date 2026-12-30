# Security

## Report a problem

Please do not open a public issue. Use [private reporting on GitHub](https://github.com/rakshixh/Lumen-portfolio/security/advisories/new) and include what you found, how to reproduce it and what it could affect.

This is a volunteer project, so replies can take a few days. You will be told when the problem is confirmed and fixed, and credited if you wish.

## Supported version

Fixes go into the latest version on the `main` branch. Copies made from the template do not update by themselves, so run `npm audit` in your copy from time to time.

## What is built in

- Pages are generated in advance. There are no accounts, forms, database, cookies or trackers.
- Content is checked before each build, and unsafe links are rejected.
- Security headers, including a Content Security Policy, are set in `lib/security.mjs`. The policy allows inline scripts, because pages generated in advance need them.
- Every change is checked for known vulnerabilities, and again each week.
