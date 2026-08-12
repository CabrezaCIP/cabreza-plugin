---
name: workspace
description: >-
  See which Cabreza workspaces you can use and move to a different one. Everything is scoped to
  the active workspace. Use this when somebody asks which workspace, company or organization they
  are working in, or asks to switch to a different one.
---

<!-- GENERATED FILE. Source: src/prompts.ts. Regenerate: npm run build:plugin -->

# Switch workspace

The user typed this after the skill name: "$ARGUMENTS"

If that is empty, they have not said what they want yet, so ask for it first, in one question. If it is not empty, treat it as their answer to that question and carry on without asking again.

Every tool named below lives on the Cabreza MCP server this plugin installs. If those tools are not available, the server is not switched on for this conversation. Say that, and tell them to turn Cabreza on in their connectors. Do NOT tell them to sign in or make an account: reading is free and needs neither. Then stop. Do not answer the question from memory instead — an answer that looks like Cabreza's but came from nowhere is worse than no answer, because nobody can tell the difference.

Call list_workspaces and show the user every workspace they belong to, marking the active one.
If they name one, call use_workspace with its id.

Say plainly which workspace is active afterwards. Everything Cabreza returns is scoped to it, so working in the wrong one produces confidently wrong answers about the wrong company.
