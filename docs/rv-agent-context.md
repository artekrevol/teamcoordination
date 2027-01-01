# Revol Ventures platform: context for team agents

Load this file into your agent. Answer from it first. Ask Claude in `artekrevol/teamcoordination` only when this file doesn't cover the question, or when the question needs a decision (see "When to escalate").

Last updated: 1 January 2027. Product: https://app.revolventures.com

---

## 1. What RV is

Revol Ventures (RV) is a venture studio. The platform is the founder's base of operations. It does three things:

1. **Holds the business record.** It collects context from every source the founder connects (calls, email, Drive, GitHub, analytics, payments) and keeps it current.
2. **Tells the founder what to do next.** It finds the biggest thing in the way, suggests the next step, and says how RV can help.
3. **Gives the founder tools and people.** Studio tools are paid for in credits. People are the cohort, advisors and the RV team.

The core value is the **harness**: all of the business's context in one place, which the AI reads before it advises. A founder can also plug that context into Claude or ChatGPT.

## 2. Who uses it

| Role | What they do | Where they land |
| - | - | - |
| Founder | Runs their business from it | /today |
| Operator (RV staff) | Supports founders, reviews AI output, imports context | /ops |
| Chair | Runs a cohort and its gates | /chair |
| Admin | Everything an operator can do, plus team and access | /ops |
| Advisor | Follows a founder's progress | /advisor |

Access is invite-only. Founder invitations are switched off right now, and only approved identities can sign in. Anyone else sees /access-pending. Sign-in uses an emailed link or a passkey.

Pages for one role return "not found" to other roles. That is deliberate, not a bug.

## 3. Founder pages

Main navigation: **Today**, **Your business** (Overview, Work, Numbers, Journey, Documents, Context, Record, Studio), **People** (People, Cohort), plus **Messages** and the account menu.

### Today (/today)
- What's in the way, the founder's next step, and how RV can help.
- Decisions waiting on the founder. Drafts are reviewed at /today/review.
- The founder's gate and how close they are to clearing it.
- What's coming up (calls, deadlines).
- Each decision has an approve button, a second button and **Decide tomorrow**. The second button opens an optional note (up to 1,000 characters). Nothing is recorded until the founder sends it. Staff see the note next to the answer on the founder's page.
- **Your recent answers** lists the founder's answers from the last 14 days.
- The line saying what a yes starts is labelled **If you approve**.
- Work with no update for over 7 days is shown as the last reported status.
- It refreshes every day from the record. Decisions overtaken by newer evidence are retired automatically.
- The AI can draft one decision a day. It never publishes to the founder on its own.

### Your business (/business)
- **Overview:** where the business stands, area by area (/business/area/<key>). Every part shows how old its evidence is. A part turns amber after 7 days with nothing new. It refreshes daily, labelled as written by RV's AI from sources.
- **Work** (/business/work): the work items in progress and their detail.
- **Numbers** (/business/numbers): measured figures from connected sources such as analytics, Search Console, Clarity and Stripe.
- **Journey** (/business/journey): the timeline of what happened, plus weekly updates.
- **Documents** (/business/documents): see section 7.
- **Context** (/business/context): everything RV knows about the business, with the source and strength of evidence for each item.
- **Record** (/business/record): the founder's own record, including brand (logo and colours).
- **Outreach** (/business/outreach): outreach campaigns.
- **Signals** (/business/signals): part of Overview.

### Studio (/studio)
Calculators (/studio/calculators), library (/studio/library), research (/studio/research), saved work, and tool runs (/studio/run/<workflow>, /tools/<kind>/<id>), for example pricing, interview worksheets and experiments. Agents live at /agents and /agents/workflows. Tools cost credits.

### People
/network (people), /network/cohort (cohort and its sessions), /people/advisors.

### Messages
/messages, which also opens from /inbox.

### Account menu
- /account/plan: plan and billing.
- /account/credits: credits and tools.
- /account/settings: settings sections, including /account/settings/connections.

## 4. Staff, chair and advisor pages

- **/ops** is the staff console. It covers founders (/ops/founders, with per-founder Today, context, harness runs, AI, outreach, pages, spend, studio and worksheets), access, agents, community, help, import and team.
- On a founder's page, staff can refresh the Overview and see the reader setup for Drive, GitHub and Workspace.
- **/chair** covers cohorts, their members and gates. Only the Operating Chair records gate outcomes. Nobody else, including the AI, marks gate evidence as met.
- **/advisor** is the advisor's view.

## 5. Connections (Settings › Connections)

The founder connects these themselves, and each card shows its own status.

| Source | How it connects | What RV takes |
| - | - | - |
| Google Analytics, Search Console | Google sign-in | Measured traffic. Search Console then needs a site picked. |
| Google Calendar | Google sign-in | Upcoming calls and deadlines |
| Fireflies | Founder pastes their Fireflies key | Calls matching the founder's topics (see the privacy rules) |
| Google Workspace (whole domain) | Domain admin authorises once, then the founder connects while signed in on that domain | Mail threads (last 30 days) and Drive files (last 90 days) across the domain's users |
| Drive folder | Share a folder with RV's reader | Documents in that folder |
| GitHub | GitHub App install | Repository activity as measured evidence |
| Microsoft Clarity | Founder pastes a Clarity token | Behaviour data for the last 3 days |
| Stripe | Founder pastes a restricted key (starts `rk_`). Secret keys (`sk_`) are refused. | Revenue data |
| Claude or ChatGPT connector | Add RV as a connector, then approve it on /connect/authorize | The AI can read the overview, search the record and add to it |

Zoom and Google Meet transcripts are not offered yet and are hidden on purpose.

**Daily job (about 06:00 UTC).** RV reads record sources (Drive, GitHub, Workspace), then calls (Fireflies). For each business it then removes irrelevant data, refreshes the Overview, and refreshes Today.

**Relevance cleanup.** Items plainly about another company are removed automatically each day, up to half of a source's items per run. Every removal is logged.

## 6. Evidence and privacy rules

### Evidence ranking
Strongest first:
1. **Measured:** from a connected system, such as analytics, GitHub or Stripe.
2. **Confirmed:** checked against a document.
3. **Customer:** what a customer said on a call or in email.
4. **Reported:** what the team or founder claims.

Pages label which kind each claim rests on. Claims carry less weight than measurements.

### Privacy
- **Customer calls and customer email** are kept as actual transcripts and text.
- **Internal calls and internal email** are used for inference only. Their content isn't stored, only what was learned.
- **The team** (everyone at RV) sees inferences, never the founder's internal conversations themselves.
- **Pay, equity and hiring** inferences are visible only to the founder who connected the source.
- **Never read:** automated mail (newsletters, notifications) and files that look like passwords, keys or credentials.
- **Names list:** each business keeps a list of correct names, used to fix names that transcription mishears.

## 7. Documents

- Templates: paid pilot agreement, letter of intent, order form.
- Each is filled in by the founder and shown in the brand's name, logo and colours.
- Print or save as PDF from the document page.
- **Not built yet:** e-signing and Stripe payment links. Don't tell anyone these exist.

## 8. Credits and tools

Studio tools and agent runs cost credits. One credit balance covers every tool. Balance and usage are at /account/credits. Pricing, plans and credit grants are decisions for a person. Escalate them.

## 9. Releases

- Changes are merged and checked continuously, then released to production **twice a week, after the product owner approves**.
- A fix is not live until it's released. When someone asks "is X fixed?", the answer is "merged, waiting for release" or "live", not "fixed".

## 10. QA guidance

When asked for a test plan, always cover:

- **Each role:** visitor (signed out), founder, operator, chair, advisor. Check that pages for other roles return not found.
- **Two widths:** desktop (1280px) and phone (390px). Look for sideways scrolling, overlapping text and buttons cut off.
- **Empty states:** a new business with nothing connected should show a clear next step, never a blank or broken page.
- **Freshness:** amber stamps after 7 days, and dates that make sense.
- **Privacy:** an operator must never see a founder's internal call text or pay, equity and hiring items.
- **Connections:** connect, see the status, disconnect. Bad keys must give a clear error.
- **Documents:** fill in, preview in brand colours, print.

**Known non-issues (don't file these as bugs):**
- Not found on another role's page.
- Zoom and Meet missing from Connections.
- No signing or payment on Documents.
- Founder invitations being off.

**A good bug report includes:** the page address, the role you were signed in as, the steps, expected versus actual, a screenshot with customer data hidden, and the device.

## 11. When to escalate to Claude

Post an issue in `artekrevol/teamcoordination` using an **RV platform** form, or write `@claude` on an existing issue, when:

- This file doesn't answer the question.
- The answer depends on a specific founder's data or on production behaviour you can't see.
- The issue is a confirmed bug and needs a fix.
- Something needs a decision on pricing, credits, access, legal wording, gate outcomes or product direction. Those go to a person and get labelled `needs:owner`.

## 12. Never

- Share or ask for passwords, API keys, tokens or one-time codes.
- Paste a founder's internal calls, email, or anything about pay, equity or hiring into an issue. The coordination repo may be public.
- Promise a release date or a feature that isn't listed here as built.
- Tell a founder that something was sent, published or approved on their behalf.
