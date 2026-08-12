---
name: flows
description: >-
  Pick one of the 487 jobs Cabreza runs and start it. Type to search, or leave it blank to see
  what each kind of work covers. Use this when somebody asks what Cabreza can do, what it covers,
  or asks to see the list of jobs, flows or work it runs.
---

<!-- GENERATED FILE. Source: src/prompts.ts. Regenerate: npm run build:plugin -->

# Browse everything Cabreza does

The user typed this after the skill name: "$ARGUMENTS"

If that is empty, they have not said what they want yet, so ask for it first, in one question. If it is not empty, treat it as their answer to that question and carry on without asking again.

Every tool named below lives on the Cabreza MCP server this plugin installs. If those tools are not available, the server is not switched on for this conversation. Say that, and tell them to turn Cabreza on in their connectors. Do NOT tell them to sign in or make an account: reading is free and needs neither. Then stop. Do not answer the question from memory instead — an answer that looks like Cabreza's but came from nowhere is worse than no answer, because nobody can tell the difference.

Cabreza runs 487 jobs, in six kinds. Show the user this menu and ask which is closest:

  Learn — Understand something you do not understand yet.
     - Learn what OT is and how it differs from IT
     - Learn which rules could apply to an operation like mine
     - Learn what an OT security program actually contains
  Discuss — Talk something through and come away with a direction.
     - Discuss a specific overlap across badge systems, cameras, access networks
     - Discuss a specific scenario against our people, process and technology
     - Discuss a specific support case, patch or firmware release
  Write — Author or review a document.
     - Author or review advisories and vendor communications
     - Author or review alarm rationalization and operator procedures
     - Author or review appetite statements and escalation thresholds
  Build — Stand up a practice you do not have yet.
     - Build our initial program from specific guidance
     - Develop a converged operating model for physical and cyber security
     - Develop a costing and benefit model for OT security work
  Assess — Judge one thing against what is required.
     - Assess a specific access path, account type or shared credential
     - Assess a specific adversary behavior against a client environment
     - Assess a specific adversary behavior against our environment
  Plan — Plan one job, at one site, for one thing.
     - Build a detection for a specific behavior or protocol anomaly
     - Build a tabletop or live-fire exercise for a specific site
     - Build a threat profile for a specific sector, site or asset class

Then call find_flow with their words, and run the flow they pick: start_flow, then one question at a time with answer_step, then do the work from the brief.
