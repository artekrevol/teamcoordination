# TekRevol Client Hub: what the assistant should know

Address: https://hub.tekrevol.com. Full detail is in `docs/hub-agent-context.md`.

## What it is

A workspace for TekRevol's clients. Clients work through their product idea with TekRevol, from early validation to scaling, and see proposals, documents and progress in one place. TekRevol strategists use a strategist console to review each client's plan and shape engagements.

## Public and private parts

- **Public:** the home page and nine tools. Each tool has its own page at hub.tekrevol.com/tools/<tool>. Eight of the nine can be tried without signing up. Saving a result needs a workspace. Cost and timeline needs a workspace from the start, because a strategist prepares it.
- **Private:** each client's workspace. It holds private client data. Only that client, the people they invite and TekRevol staff can open it. Clients reach it by signing in at hub.tekrevol.com/workspace, or with a private link TekRevol sent them. Their teammates are invited by email and must sign in.

## Accounts

Clients sign in with Google or an emailed link. Microsoft (Outlook) and Apple sign-in are built but not switched on. Staff sign in separately at hub.tekrevol.com/console with their tekrevol.com Google account.

Signing in must only ever open your own workspace. Report anything else as a bug straight away, labelled `needs:owner`.

## Documents and signing

Two documents are signed in the Hub, by typing a full name:

- **The NDA.** Offered when booking a call. The client can sign then or decide after the call. It must never block booking a call.
- **The Engagement Agreement.** Signing it is how a client accepts a proposal. It includes TekRevol's Terms and Conditions, which the client accepts with a tick box.

TekRevol can publish a product review with offers the client can ask for. TekRevol can send invoices, and the client can read and download them and their receipts under Billing. Clients can't pay by card in the Hub today. Change orders and phase sign-off are not built.

## QA focus

When writing test checklists, always include:

- the happy path for the feature,
- signing in with Google and with an emailed link,
- making sure one client can never see another client's workspace,
- what a logged-out visitor sees,
- phone width as well as desktop.

Test only in a test workspace, never a real client's.
