# TASK-002: The Wiki Describes Every Screen Quiblo Runs On

## Problem & Motivation
The wiki described version 0.26 and two Android applications. Since then Quiblo gained a remote app, programs for computers, LG and Samsung, setting up by QR code, and a Home that asks each provider for news when the app opens. Several pages were not only silent about that but wrong: that profiles cannot be renamed or removed, that nothing refreshes by itself, that each release carries two APKs.

## Scope
- Release notes from 0.26 to 0.39.
- Four new pages for viewers: setting up from a phone, Quiblo Remote, computers, LG and Samsung.
- Two new pages for contributors: the web app, and how a phone talks to a screen.
- Every other page checked against the code and corrected.
- The code reference: `:core:remote` and `:app-remote`.
- The site's own title, description, structured data and questions.

## Explicit Non-Scope
- Changing the site's look, routes or tools.
- Rewriting dated records, such as the performance figures and what the project cost.
- The social preview image, whose words are still true of the Android apps.

## Acceptance Criteria
- No page says something about the app that version 0.39 contradicts.
- Each preview says what it was tried on.
- All test suites pass, and `tools/seo.mjs` finds the built and declared pages the same.
