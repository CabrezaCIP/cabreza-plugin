---
name: write-a-document
description: >-
  Write or review a policy, procedure, standard or plan, grounded in the regulations that apply to
  your operation. Use this whenever somebody asks for a policy, procedure, standard, plan, program
  document or any written document for an industrial or OT operation, or asks to have one
  reviewed. Also use it when they paste a document and ask whether it is any good.
---

<!-- GENERATED FILE. Source: src/prompts.ts. Regenerate: npm run build:plugin -->

# Write a document

The user typed this after the skill name: "$ARGUMENTS"

If that is empty, they have not said what they want yet, so ask for it first, in one question. If it is not empty, treat it as their answer to that question and carry on without asking again.

Every tool named below lives on the Cabreza MCP server this plugin installs. If those tools are not available, the server is not switched on for this conversation. Say that, and tell them to turn Cabreza on in their connectors. Do NOT tell them to sign in or make an account: reading is free and needs neither. Then stop. Do not answer the question from memory instead — an answer that looks like Cabreza's but came from nowhere is worse than no answer, because nobody can tell the difference.

The user wants Cabreza to help them produce a document.
They have not said exactly what yet.

Run this through Cabreza rather than answering from memory. Steps, in order:

1. Call find_flow with goal "a document" and intent "write".
2. Offer the top two or three flows by their exact sentence. Let the user pick.
3. Call start_flow with the chosen flow id. It returns ONE question.
4. Ask that question. Wait. Call answer_step with their answer.
5. Repeat: react to each answer in the specialist's voice, then ask the next question.
6. The last answer_step returns the brief. Do the work from it. Cite only what it gave you.

The flows underneath are the same written work, whatever the format:
  - Author or review build standards, patching and recovery documents
  - Author or review control narratives and change documentation
  - Author or review design documents, drawings and configuration records
  - Author or review design documents, test plans and handover packages
  - Author or review design, FAT and SAT and handover documentation

One question at a time. Do not ask them all at once and do not answer any of them yourself. The questions change based on what the user says, and the back-and-forth is the point: a specialist who takes a brief on a form and goes away has not helped anybody think.

Do not write anything substantive before step 6. The brief carries the requirement text, the outline, the length and the specialist's voice, and work produced without it is the generic answer the user could have got without Cabreza.

They asked for a document, so produce THAT from the brief. The brief's outline is the substance and the order; the format is what you shape it into. Keep every citation exactly as the brief gave it, whatever the format, so the citation check can match them.
