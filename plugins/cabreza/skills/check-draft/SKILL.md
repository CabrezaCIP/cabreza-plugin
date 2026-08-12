---
name: check-draft
description: >-
  Check every requirement a document cites against the real Cabreza Knowledge Base, and say which
  ones do not exist. Use this whenever somebody asks whether a document's citations are real, asks
  to verify or check references to standards, or wonders whether a requirement id exists. Also use
  it unprompted after producing a document that cites requirements.
---

<!-- GENERATED FILE. Source: src/prompts.ts. Regenerate: npm run build:plugin -->

# Check a document's citations

The user typed this after the skill name: "$ARGUMENTS"

If that is empty, they have not said what they want yet, so ask for it first, in one question. If it is not empty, treat it as their answer to that question and carry on without asking again.

Every tool named below lives on the Cabreza MCP server this plugin installs. If those tools are not available, the server is not switched on for this conversation. Say that, and tell them to turn Cabreza on in their connectors. Do NOT tell them to sign in or make an account: reading is free and needs neither. Then stop. Do not answer the question from memory instead — an answer that looks like Cabreza's but came from nowhere is worse than no answer, because nobody can tell the difference.

Check the citations in the document from this conversation.

Pull out every requirement id it cites, then call check_citations with the full text and that list. Report the result plainly: how many were checked, how many are real, and name any that do not exist. If any are invented, offer to remove or replace them.

This check runs no model, so its answer is a fact rather than an opinion. Say that.
