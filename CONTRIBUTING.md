# Contributing

The people who know what a good OT question looks like are the people doing the work. If a skill asks
the wrong thing, or misses the way your sector says it, we want the fix.

## What we want

**Better trigger wording.** Each skill has a `description` that tells the model when to reach for it. If
you typed something reasonable and the plugin stayed silent, that is a bug. Tell us the exact words
you typed.

**A front door we do not have.** Twelve skills cover the common ways in. If your work starts
somewhere else, open an issue describing the first question you would want asked.

**Hook patterns.** The hook catches OT questions and stays out of everything else. Both directions are
worth reporting: a question it should have caught, and an unrelated prompt it interrupted.

**Plain language.** Anything that reads like a vendor wrote it.

## What we cannot take

**Changes to what a standard says.** The document text lives in the Knowledge Base, not in this
repository. If a requirement is wrong or missing, open an issue and we will fix it at the source.

**Anything that recommends a product.** The Knowledge Base is unsponsored, and that is the whole
proposition. A change that steers an answer toward a vendor gets closed, including ours.

**Anything that weakens the grounding rules.** Every skill tells the model to stop rather than answer
from memory. That rule is the product.

## How

1. Open an issue first for anything larger than wording. It saves you writing something we cannot
   merge.
2. Fork, change, open a pull request. Describe what you typed, what happened, and what should have
   happened.
3. Test it locally. In Claude Code: `claude --plugin-dir ./plugins/cabreza`. Then use the
   plugin normally.

You cannot run the server. It is closed source, and the skills call it. You can still test whether a
skill loads, whether the hook fires on your wording, and whether the instructions read clearly.

## Licence

Contributions are PolyForm Noncommercial 1.0.0, the same as the rest of the repository. By opening a
pull request you agree your change ships under it.
