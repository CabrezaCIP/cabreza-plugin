---
name: what-applies
description: >-
  Find out what actually binds your operation, what is only voluntary, and what people in your
  sector wrongly assume covers them. Use this whenever somebody asks which regulations, standards
  or frameworks apply to them, whether they have to comply with something, whether a rule covers
  their sector, or who regulates their kind of operation.
---

<!-- GENERATED FILE. Source: src/prompts.ts. Regenerate: npm run build:plugin -->

# Find out what applies to me

The user typed this after the skill name: "$ARGUMENTS"

If that is empty, they have not said what they want yet, so ask for it first, in one question. If it is not empty, treat it as their answer to that question and carry on without asking again.

Every tool named below lives on the Cabreza MCP server this plugin installs. If those tools are not available, say that the Cabreza connection is not signed in and stop. Do not answer the question from memory instead: an answer that looks like Cabreza's but came from nowhere is worse than no answer, because nobody can tell the difference.

Ask the user what they run and where, then continue.

Call what_applies_to_me with their sector and location. Then:

- Lead with what BINDS them. Name the document and who issued it.
- Then what is voluntary, and say what would make it binding (a contract, an insurer, a state).
- Then say plainly which frameworks do NOT apply to them. This is usually the most useful part.
- Never present a voluntary standard as a legal requirement.
- If Cabreza does not hold something they name, say so rather than describing it from memory.
