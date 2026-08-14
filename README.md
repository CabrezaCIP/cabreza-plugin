# OT Security by Cabreza

The dedicated OT security knowledge bank and agent for learners, tinkerers and industry
professionals. Right inside ChatGPT and Claude with no sign up required.

Cabreza is the go-to plugin for authoritative, trusted OT security information to search, synthesize
and generate outputs directly from your chat.

We built this plugin for those who want to learn OT security, build assessments, questionnaires and
training content. We help draft cited content for documentation, decks, messages and narratives for
cyber security deliverables and fundamental best practices.

Using Cabreza's agentic framework and guardrails, we deliver ICS, OT and CPS outputs that
intentionally avoid generic AI results. This is achieved through our toolset of flows, personas,
context, and document generation, which are connected to our trusted and authoritative knowledge
bank.

Try prompts like "Is OT security the same as IT cybersecurity?", "I need an OT security policy",
"Create an OT security training program deck", "Research consequence informed engineering", "We need
NERC-CIP compliance", "How can I better secure my water utility" or "Draft a pre-deployment checklist
for [specific] OT security tool at my [specific] company."

Dedicated OT security skills, tools, personas and knowledge that assist you where you work. That's
what you get. If you already use Cabreza, this plugin extends your workflows and connects directly to
your Cabreza workspace.

No vendor pays to appear in the knowledge bank. If the honest answer is that a control needs no
product at all, that is the answer you get.

---

## Install

**Claude**

```bash
/plugin marketplace add CabrezaInc/cabreza-plugin
/plugin install cabreza@cabreza
```

**ChatGPT**

Add Cabreza from the plugin directory, or connect `https://mcp.cabreza.ai/plugin` directly.

Reading is free and needs no account. Sign in only when you want to keep what you made.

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

The plugin talks to Cabreza's server, so what you send to a Cabreza tool reaches Cabreza.

We record which tool ran and whether it worked. **We do not record the arguments**, which is where
your situation and your draft text live. That is a property of the code, not a promise in a policy.

One exception, and it is also in the code. If you ask for a job the plugin does not cover, we write
down what you asked for, capped at 200 characters. That is the only way we learn what the knowledge
bank is missing. It is written once, only when nothing matched, and it is tied to nothing else you
typed.

Your files never reach us. If a document is needed to answer something, the model reads it in your
chat window and sends us the question, never the file. You choose what gets saved, and nothing is
saved unless you say yes.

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

Cabreza is at [cabreza.com](https://cabreza.com). Licensed under
[PolyForm Noncommercial 1.0.0](./LICENSE). Derivative works are welcome. Commercial use is not.
