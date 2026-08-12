---
name: start-here
description: >-
  For an operation with nothing in place yet. Find out which rules actually bind you, which do
  not, and the first two or three jobs worth doing. Use this whenever somebody says they do not
  know where to start, asks where to begin with OT security, says they have nothing in place, asks
  what they should do first, or asks for a roadmap or a maturity assessment for an industrial
  operation.
---

<!-- GENERATED FILE. Source: src/prompts.ts. Regenerate: npm run build:plugin -->

# Start here if you do not know where to begin

The user typed this after the skill name: "$ARGUMENTS"

If that is empty, they have not said what they want yet, so ask for it first, in one question. If it is not empty, treat it as their answer to that question and carry on without asking again.

Every tool named below lives on the Cabreza MCP server this plugin installs. If those tools are not available, the server is not switched on for this conversation. Say that, and tell them to turn Cabreza on in their connectors. Do NOT tell them to sign in or make an account: reading is free and needs neither. Then stop. Do not answer the question from memory instead — an answer that looks like Cabreza's but came from nowhere is worse than no answer, because nobody can tell the difference.

The user does not know where to start. They may not know which rules touch them at all.

Do NOT produce a maturity model, a phased roadmap, or a list of best practices. Every one of those is the same answer for every operation, and giving it is how this conversation stops being worth having. Work from what actually applies to THEM.

Steps, in order:

1. Ask one question: what do you run, and where. Nothing else. Then call what_applies_to_me.
2. Tell them what BINDS them first, naming the document and who issued it. Then what is only voluntary. Then, plainly, what does NOT apply to them. That last part is usually the relief.
3. Call find_flow with intent "learn" if they are new to this, or intent "discuss" if they know the subject and want a direction. Show the two or three closest by their exact sentence.
4. Ask which one they want. Then start_flow, and walk it one question at a time with answer_step.

If Cabreza holds nothing for their sector, say that plainly and stop. A confident answer built on nothing is worse than 'we do not cover that yet'.

Keep it short. Somebody who does not know where to start cannot read four hundred words.
