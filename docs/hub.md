# TekRevol Client Hub: what the assistant should know

Address: https://hub.tekrevol.com.

## What it is

A customer-side workspace for TekRevol's clients. Clients use it to work through their product with TekRevol, from early validation to scaling, and to see proposals, documents and progress in one place. TekRevol strategists use a strategist console to see each client's workspace and shape engagements.

## Public and private parts

- **Public:** the marketing page and free tools. Each tool has its own page at hub.tekrevol.com/tools/<tool>. Using a tool asks the person to sign up for a workspace.
- **Private:** each client's workspace. It holds private client data and is only visible to that client and TekRevol strategists. Clients reach theirs through a link into their own room, not through the public home page.

## Accounts

Sign-up works with Google, Microsoft (Outlook) and Apple accounts. Signing in must only ever open your own workspace. Report anything else as a bug straight away, labelled `needs:owner`.

## Documents and signing

The Hub workflow includes TekRevol document templates with e-signing at each step: an NDA around the first call, proposal terms, and the agreement signed on the document itself. The NDA must never block booking a call.

## QA focus

When writing test checklists, always include:

- the happy path for the feature,
- signing in with each account type,
- making sure one client can never see another client's workspace,
- what a logged-out visitor sees,
- phone width as well as desktop.
