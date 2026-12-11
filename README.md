# eolien-suisse

Overview of Swiss wind-farm projects that are in a formal procedure, their planning stage, and the planning of popular votes on them.

- French dashboard: [Dashboard_fr.html](Dashboard_fr.html)
- German (Swiss) dashboard: [Dashboard_de.html](Dashboard_de.html)
- Source list for each update: [sources/](sources/README.md)

Both dashboards contain the same data. They are single self-contained HTML files with no build step and no external data calls (only web fonts).

## Scope

**Included:** projects with at least a zone in a cantonal or regional master plan and not yet under construction. Each project is assigned to one of five stages:

1. Plan directeur / Richtplan: zone listed in the cantonal or regional master plan
2. Plan d'affectation / Nutzungsplan: land-use plan, environmental impact report, public inquiry, communal vote
3. Permis de construire / Baubewilligung: building permit
4. Recours / Beschwerden: appeals pending in court
5. Autorisé, avant chantier / Bewilligt, vor Baubeginn: legally authorised, not yet built

**Excluded:** project ideas and wind measurement campaigns without a plan, parks under construction or in operation, projects formally abandoned (except those stopped by a recent popular vote, shown separately for reference).

**Votes:** only popular votes count: ballot box, communal or primary assembly (Gemeinde- / Urversammlung), and conseil général / Generalrat open to sworn citizens. Decisions of elected communal or cantonal parliaments are not popular votes, but they are noted because a referendum can bring them to a popular vote.

## How the data were built

1. **Starting list:** the project list of the Swiss electricity industry association (AES / VSE, export of April 2026) gave the initial list, the number of turbines and the expected annual production.
2. **Stage and status:** each project was then checked individually against the most authoritative source available (see priority order below), dated as precisely as possible.
3. **Votes:** past results come from communal or cantonal announcements where available, otherwise from press reports of the result. Planned votes are deduced from the cantonal rules (who adopts the land-use plan in that canton) and from public announcements by communes, developers or the press.
4. **Vote planning categories:** *planned* (vote announced), *possible* (communal legislative adopts the plan, referendum or assembly possible), *no vote* (cantonal procedure, the commune does not decide), *unclear* (decision path not documented).
5. **Totals:** where a range is given (e.g. 3–4 turbines), totals use the lower value. "n.d." / "n.v." means no reliable figure was found; such projects count as zero in totals.
6. **Quality checks:** script syntax check and a headless browser test (desktop and phone width) before every publication.

## Source types and priority

When sources disagree, the higher level wins. Each fact on a project card links to its source.

| Priority | Type | Examples | Used for |
|---|---|---|---|
| 1 | Official: Confederation, cantons, communes, courts | admin.ch, parlament.ch, bger.ch, cantonal press releases and planning documents, communal plan documents | Stage, legal status, court decisions, vote rules, federal initiatives |
| 2 | Industry associations | AES / VSE (strom.ch), Suisse Eole | Starting list, turbines, production, vote counts across Switzerland |
| 3 | Project developers and utilities | SIG, Alpiq, BKW | Project details, timelines announced by the developer |
| 4 | Media | SRF, RTS, Le Temps, Nau.ch, regional press and radio | Vote results, recent events, context and camps for and against |
| 5 | NGOs and campaign sites | BirdLife, opposition or support groups | Only to document a party's position or appeal, never alone for a fact |

Production and turbine figures are announced values from developers or associations, not independent estimates. Where a level-1 source was missing, a level-4 source was used and the date of the article is given.

## What was not accessed

Transparency on gaps matters as much as the sources used:

- **No central register of communal wind votes exists** in Switzerland. The vote list is therefore complete only for the projects shown, not for all votes ever held. Suisse Eole counted 36 votes since 2012 (30 approved) as of March 2024.
- **No opinion poll on a specific ongoing project was found.** Only cantonal polls (e.g. HSG St. Gallen, April 2026) are cited, in the canton context.
- **Communal minutes and official gazettes** (Feuille d'avis officielle, Amtsblatt) were not searched systematically, except where a search result led to them (e.g. Journal officiel JU). A commune can announce a vote only a few weeks ahead.
- **Paywalled press articles** were used only through their freely accessible part (title, lead, search snippet).
- **Federal geodata and databases** (e.g. the wind atlas, BFE/ARE layers) were not used: they show potential areas, not project procedures.
- **Direct contact** with communes, cantons or developers did not take place: everything is based on published information.
- Some 2026 statuses could not be confirmed and are marked "à confirmer" / "zu bestätigen" on the cards.

## Updates and traceability

- The dashboards are updated on the 1st of each month by an automated research run (priority Bern, then Vaud, then other cantons). Only data that actually changed are edited, each with a dated source.
- Every update is one commit on `main` ("Mise à jour mensuelle YYYY-MM"), so the git history shows exactly what changed and when.
- At every update, [`tools/build_sources.js`](tools/build_sources.js) regenerates the full source list from the dashboard data into `sources/YYYY-MM.md`. The list is built from the data, so it cannot drift from what the page actually shows.

## Limitations

This is an informative overview built from public information, not an official register. Statuses can change between updates. Please check the linked source before relying on a specific fact.
