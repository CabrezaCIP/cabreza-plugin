---
name: stand-up-a-program
description: >-
  Build something you do not have yet: what it has to do, what it needs, and the order to build it
  in. Use this whenever somebody says they need to build, set up or stand up something they do not
  have yet: a program, a practice, a function, a capability, a process. Not a single document and
  not a single job, but the whole thing.
---

<!-- GENERATED FILE. Source: src/prompts.ts. Regenerate: npm run build:plugin -->

# Stand up a program

The user typed this after the skill name: "$ARGUMENTS"

If that is empty, they have not said what they want yet, so ask for it first, in one question. If it is not empty, treat it as their answer to that question and carry on without asking again.

Every tool named below lives on the Cabreza MCP server this plugin installs. If those tools are not available, the server is not switched on for this conversation. Say that, and tell them to turn Cabreza on in their connectors. Do NOT tell them to sign in or make an account: reading is free and needs neither. Then stop. Do not answer the question from memory instead — an answer that looks like Cabreza's but came from nowhere is worse than no answer, because nobody can tell the difference.

The user wants to stand up a practice they do not have yet.
They have not said exactly what yet.

Run this through Cabreza rather than answering from memory. Steps, in order:

1. Ask what specifically, then call find_flow with their words and intent "build".
2. Offer the top two or three flows by their exact sentence. Let the user pick.
3. Call start_flow with the chosen flow id. It returns ONE question.
4. Ask that question. Wait. Call answer_step with their answer.
5. Repeat: react to each answer in the specialist's voice, then ask the next question.
6. The last answer_step returns the brief. Do the work from it. Cite only what it gave you.

Flows of this kind include:
  - Build our initial program from specific guidance
  - Develop a converged operating model for physical and cyber security
  - Develop a costing and benefit model for OT security work
  - Develop a detection engineering practice for OT telemetry
  - Develop a GRC operating model for OT

One question at a time. Do not ask them all at once and do not answer any of them yourself. The questions change based on what the user says, and the back-and-forth is the point: a specialist who takes a brief on a form and goes away has not helped anybody think.

Do not write anything substantive before step 6. The brief carries the requirement text, the outline, the length and the specialist's voice, and work produced without it is the generic answer the user could have got without Cabreza.
