# Playwright CI/CD demo

A small, intentionally simple Playwright framework built for one purpose:
**teaching a fellow QA engineer how CI/CD actually works**, by showing it
instead of just describing it.

Target app: [saucedemo.com](https://www.saucedemo.com) — a stable practice
site, safe to hit repeatedly, no real data or rate limits.

## Structure

```
tests/
  pages/
    LoginPage.ts        # Page Object for the login screen
    InventoryPage.ts     # Page Object for the products screen
  login.spec.ts          # Login flow tests
  inventory.spec.ts      # Inventory flow tests + one toggleable demo failure
.github/workflows/ci.yml # The pipeline itself
playwright.config.ts
```

## Run it locally

```bash
npm install
npx playwright install --with-deps chromium
npm test
npm run report   # opens the HTML report in a browser
```

## The teaching walkthrough

Use this order when introducing the concept — it goes from "what problem
does this solve" to "here's the actual pipeline," matching how a new QA
naturally builds the mental model.

### 1. The core idea (no jargon)

> "Every time someone changes code, we need to know fast if it broke
> anything. CI/CD is an automatic assistant that does that checking for
> us, every time, without anyone having to remember to ask."

### 2. CI vs CD, in one line each

- **CI (Continuous Integration)** — every push automatically builds the
  code and runs the tests, to catch breakage in minutes, not days.
- **CD (Continuous Delivery/Deployment)** — once CI passes, the code
  automatically moves toward staging or production without someone
  doing it by hand.

This project only implements the CI half — that's the part most relevant
to a QA's day-to-day, and enough to teach the whole concept.

### 3. Vocabulary, in the order you'll meet it

| Term | Where it lives in this repo | Plain meaning |
|---|---|---|
| Trigger | `on:` block in `ci.yml` | What kicks the pipeline off (a push, a PR) |
| Job / stage | `jobs: test:` in `ci.yml` | One chunk of work in the checklist |
| Pipeline / workflow | `ci.yml` itself | The whole checklist, start to finish |
| Pipeline as code | `ci.yml` living in `.github/workflows/` | The checklist is a version-controlled file, not a setting in a UI |
| Runner | `runs-on: ubuntu-latest` | The machine that executes the steps |
| Test stage | the "Run tests" step | Where your actual test suite runs |
| Artifact | the "Upload HTML report" step | A file the pipeline saves so a human can review results later |
| Quality gate | branch protection setting (see comment at bottom of `ci.yml`) | The rule that decides whether a failing pipeline can still be merged |

### 4. Live demo: watch it go green, then red

1. Push this repo to GitHub and open the **Actions** tab — watch the
   workflow run live, narrating each step as it executes.
2. Open the `playwright-report` artifact from a completed run together —
   show her this is what "the pipeline caught it" looks like from the
   inside, not just a red X.
3. Now break it on purpose: open `tests/inventory.spec.ts`, find the
   test marked `DEMO:`, and change `EXPECTED_ITEM_COUNT` to any wrong
   number. Commit and push.
4. Watch the Actions tab together as the job fails. Open the new HTML
   report artifact and look at the failure output — this is the moment
   that usually makes it click.
5. Flip the number back to `6`, push again, watch it go green.

### 5. Where to take her next

Once the demo lands, the natural next lessons are the ones covered in
the [terminology table above](#3-vocabulary-in-the-order-youll-meet-it)
in more depth — flaky test handling, splitting fast vs. slow test jobs,
and what "quality gate" means as a design decision rather than a
checkbox.
