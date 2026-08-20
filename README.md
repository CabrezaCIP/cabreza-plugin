# OT Security by Cabreza

![Beta](https://img.shields.io/badge/status-beta-ff2d78)
![Licence](https://img.shields.io/badge/licence-PolyForm%20Noncommercial%201.0.0-4a4a4a)

The plugin's own page: **[cabreza.com/plugin](https://cabreza.com/plugin)**. What it does, the
install address, and prompts you can copy.

**This is a beta.** It works, and it is in front of early users on purpose. Tools and answers will
change while we learn what you actually ask it. Tell us what breaks.

The open-source and dedicated OT security knowledge bank and agent for learners, tinkerers and
industry professionals. Right inside ChatGPT and Claude — free to use with an email; verify it only to save context.

Cabreza is the only plugin for authoritative, trusted OT security information to search, synthesize
and generate outputs directly from your chat.

We built this plugin for those who want to learn OT security, build assessments, questionnaires and
training content. We help draft cited content for documentation, decks, messages and narratives for
cyber security deliverables and fundamental best practices.

Using Cabreza's agentic framework and guardrails, we deliver ICS, OT and CPS outputs that
intentionally avoid generic AI results. This is achieved through our toolset of flows, personas,
context, and document generation, which are connected to our trusted and authoritative knowledge
bank.

Dedicated OT security skills, tools, personas and knowledge that assist you where you work. That's
what you get. If you already use Cabreza, this plugin extends your workflows and connects directly to
your Cabreza workspace.

No vendor pays to appear in the knowledge bank. If the honest answer is that a control needs no
product at all, that is the answer you get.

---

## Try it with these

Copy one, paste it into ChatGPT or Claude.

```text
Is OT security the same as IT cybersecurity?
```

```text
I need an OT security policy
```

```text
Create an OT security training program deck
```

```text
Research consequence informed engineering
```

```text
We need NERC-CIP compliance
```

```text
How can I better secure my water utility
```

```text
Draft a pre-deployment checklist for [specific] OT security tool at my [specific] company
```

---

## Install

**Claude**

Settings, then Plugins. Click Add Marketplace, paste the name below, then click Sync.

```text
CabrezaInc/cabreza-plugin
```

Then open Cabreza, go to its Connectors tab, click Connect, and click Add on the box that opens. It
is already filled in. Skip that and the skills load but the knowledge bank stays shut.

**ChatGPT, in the app**

Settings, then Plugins. Click Add, then Add a marketplace. Paste the same name, click Add
marketplace, then click Install beside Cabreza.

If Add is missing, turn on Developer mode under Settings, Security and login. On a Team or Enterprise
plan, your admin adds it.

**ChatGPT, in the browser**

The browser has no marketplace. Go to `chatgpt.com/plugins`, click the plus, name it Cabreza, and
paste:

```text
https://mcp.cabreza.ai/plugin
```

Set Authentication to **Mixed**, tick the box, then click Create. Pick OAuth instead and ChatGPT
demands a sign-in before it shows you a single tool.

**Claude Code**

```bash
/plugin marketplace add CabrezaInc/cabreza-plugin
/plugin install cabreza@cabreza
```

Reading is free and needs no account. Saving a draft needs an email, and verifying it keeps the context.

---

## What you get

**Twelve front doors.** Ask for any of these in your own words, or name one directly where your chat
window supports it:

| | |
| --- | --- |
| `learn` | What a standard, requirement or control actually says |
| `what-applies` | What binds your operation, what is voluntary, what does not touch you |
| `start-here` | You have nothing in place yet and need the first two or three jobs |
| `write-a-document` | A policy, procedure, standard or plan |
| `training-material` | A course outline, an awareness pack, a briefing for one crew |
| `make-a-deck` | Slides for leadership, a board or an audit committee |
| `stand-up-a-program` | Build something you do not have yet |
| `check-one-thing` | Judge one asset, control, finding or document |
| `plan-a-job` | One job, one site, with owners and dates |
| `check-draft` | Verify every requirement a document cites is real |
| `flows` | Browse all 487 jobs |
| `workspace` | See and switch workspace |

In Claude Code each one is also a command: `/cabreza:learn`, `/cabreza:what-applies`, and so on.

**What has just happened.** Ask what is new, or ask about a vendor, a product or a CVE. The answer
comes from the advisories, alerts and guidance the publishing bodies put out, each one with its source
and its date.

**One account, either window.** Work all morning in one and pick it up in the other. What you saved
carries a note of where you said it.

**Your tokens, your window.** Cabreza hands over grounded material and stores what you choose to keep.
It never calls a model of its own, so nothing you write here is billed twice or processed elsewhere.

---

## What it will not do

It will not answer an OT question from the model's own memory. If the Knowledge Base does not hold the
document you named, it says so and stops. An answer that carries Cabreza's shape but none of its
sources is worse than no answer, because it reads exactly the same.

---

## The prompt hook, in full

**Claude Code and Cowork only.** It does not run in claude.ai chat and it does not run in ChatGPT.
There, Cabreza appears when you ask for it, or when the model reaches for a skill on its own.

This plugin installs one hook. Read it before you install: it is 90 lines at
[`hooks/take-the-question.mjs`](./plugins/cabreza/hooks/take-the-question.mjs).

Where it does run, it runs on your machine every time you submit a prompt. It matches the text
against a short list of OT security patterns. If one matches, it adds a line of context telling the
model to use this plugin rather than answer from memory. If nothing matches, it prints nothing.

- It makes no network request. Nothing leaves your machine because of the hook.
- It runs no shell command and reads no files.
- It never blocks or rewrites your prompt. Your words reach the model as you typed them.
- If it crashes or is missing, your prompt goes through unchanged.

It exists because "what is OT" is the single most common thing anybody types about this subject, and
a model that already believes it knows the answer does not go looking for a tool.

---

## What we can see

The plugin talks to Cabreza's server, so what you send to a Cabreza tool reaches Cabreza. We use it
to answer you, to run and secure the service, and to improve what the knowledge bank covers. We do
not sell it.

**Your files never reach us.** If a document is needed to answer something, the model reads it in
your chat window and sends us the question, never the file.

Anything you save goes into your own Cabreza workspace. The
[Privacy Policy](https://cabreza.com/privacy) has the whole picture, and the section on this plugin
is the one to read.

---

## Running it yourself

You cannot, entirely. The skills, the hook and the manifests are here under PolyForm Noncommercial
1.0.0. The server they call is closed source, and a fork pointed at nothing returns nothing.

Change it, fork it, build on it, and share what you build. The one thing the licence does not allow
is making money from it. What a fork is good for: changing how the skills ask, adding a front door
we did not think of, and sending it back. See [CONTRIBUTING](./CONTRIBUTING.md). Security reports go
to the address in [SECURITY](./SECURITY.md).

"Cabreza" and the Cabreza logo are ours and are not covered by the licence. A fork must use its own
name.

---

The plugin's own page is [cabreza.com/plugin](https://cabreza.com/plugin). Cabreza is at
[cabreza.com](https://cabreza.com). Licensed under
[PolyForm Noncommercial 1.0.0](./LICENSE). Derivative works are welcome. Commercial use is not.
