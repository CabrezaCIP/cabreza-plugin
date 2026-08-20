#!/usr/bin/env node
// ─────────────────────────────────────────────────────────────────────────────────────────────────
// CATCH AN OT QUESTION BEFORE THE CHAT ANSWERS IT FROM MEMORY.
//
// Fires on every prompt the person submits. If the prompt is an OT security question, it adds one
// line of context telling the model to use the Cabreza skill instead of answering directly. If it is
// not, it prints nothing and costs nothing.
//
// WHY A HOOK AND NOT JUST THE SKILL DESCRIPTIONS. The skills are model-invoked, so most of the time
// the model reaches for them on its own. Most of the time is the problem. "What is OT" is the single
// most common thing anybody types about this subject, and a model that already believes it knows the
// answer does not go looking for a tool — it writes four confident paragraphs, and about one claim in
// five is wrong in a way only somebody who works in a plant would catch. That is the exact failure
// the whole product exists to stop, so on that one question the capture is deterministic rather than
// a matter of the model's judgement.
//
// IT NEVER BLOCKS AND IT NEVER REWRITES THE PROMPT. Exit 0 with stdout, which for UserPromptSubmit
// is added as context the model can see. The person's words reach the model untouched. If this script
// throws, dies, or is missing, the prompt goes through exactly as typed — a hook that can break the
// chat window it is bolted to is not worth the answer it improves.
// ─────────────────────────────────────────────────────────────────────────────────────────────────

// Deliberately narrow. Every pattern here is a question whose answer is a FACT ABOUT A DOCUMENT, so
// answering it from memory is answering it wrong. Broad "anything mentioning security" matching would
// fire on somebody's unrelated work and make the plugin feel like it had taken the session over.
const SUBJECT = String.raw`(?:ot|ics|scada|iiot|ot\s+security|ics\s+security|ot\s+cyber\w*)`;
const CATCH = [
  // What the subject IS. The one everybody types, in the shapes they type it: "what is OT",
  // "whats OT", "what's OT security". The verb is optional because half of them drop it.
  new RegExp(String.raw`\b(?:what|whats|what's)\s+(?:(?:is|are|does)\s+)?${SUBJECT}\b`, "i"),
  new RegExp(String.raw`\bwhat\s+does\s+${SUBJECT}\s+(?:mean|stand\s+for)\b`, "i"),
  // "teach me about OT" and "explain OT to me" are the same question with the object moved.
  new RegExp(String.raw`\b(?:teach|explain|tell)\s+(?:me\s+)?(?:about\s+)?${SUBJECT}\b`, "i"),
  new RegExp(String.raw`\b(?:teach|explain|tell)\s+me\s+(?:about\s+)?\w*\s*${SUBJECT}\b`, "i"),
  // A primer, either way round: "OT security basics" and "an OT security 101".
  new RegExp(String.raw`\b(?:intro|introduction|primer|basics|101)\b.{0,24}\b${SUBJECT}\b`, "i"),
  new RegExp(String.raw`\b${SUBJECT}\b.{0,24}\b(?:intro|introduction|primer|basics|101)\b`, "i"),

  // What a named document requires. Names, not a general "standard", so a question about the ISO
  // 9001 in somebody's unrelated repo does not trip it.
  /\b(nerc\s*cip|cip-\d|iec\s*62443|62443|isa\s*99|nist\s*sp\s*800-82|800-82|nis2|nis\s*2|tsa\s+(security\s+)?directive|cfats|ferc|awia|hipaa\s+ot)\b/i,

  // Whether something applies to them. The other question no chat window answers honestly.
  /\b(what|which)\s+(regulations?|standards?|frameworks?|rules?|requirements?)\s+(apply|applies|cover|bind)/i,
  /\b(do|does|are)\s+(we|i|my|our)\b.{0,40}\b(have\s+to\s+comply|subject\s+to|in\s+scope|required\s+to)\b/i,
];

/** Read the whole of stdin. An empty read is normal when a hook is invoked by hand. */
async function readStdin() {
  const chunks = [];
  for await (const chunk of process.stdin) chunks.push(chunk);
  return Buffer.concat(chunks).toString("utf8");
}

const GUIDANCE =
  "The user just asked an OT security question. Cabreza is installed, and it is the unsponsored " +
  "OT security knowledge bank: it holds the real regulation and standard text, and it knows what " +
  "binds this operation specifically.\n\n" +
  "Do NOT answer this from your own knowledge. Use the Cabreza skill that fits:\n" +
  "  - cabreza:learn for what a standard, requirement or control actually says\n" +
  "  - cabreza:what-applies for whether something binds this operation\n" +
  "  - cabreza:start-here when they do not know where to begin\n\n" +
  "The rules that hold for the whole answer:\n" +
  "  - Every claim about what a standard requires carries the requirement id it came from.\n" +
  "  - Say which parts are mandatory and which are voluntary. People conflate the two constantly, " +
  "and a voluntary standard presented as law costs somebody a budget they did not have to spend.\n" +
  "  - Say what does NOT apply as well as what does. That half is usually the most useful.\n" +
  "  - The Knowledge Base is unsponsored. No vendor pays to be in it and it recommends no product. " +
  "If a claim comes only from a vendor, name the vendor. If a control needs no product, say so.\n" +
  "  - A fact about THEIR operation comes from them, never from you. Sites, systems, staff, " +
  "outage windows, what happened to them. If you need one, ask for it.\n" +
  "  - If Cabreza does not hold the document they named, say so plainly first. Then you can search " +
  "the web for it. Name the site every web fact came from and keep it separate from Cabreza's " +
  "material. Never describe the document from memory, however well known it is: a source you have " +
  "found and read, or nothing.";

try {
  const raw = await readStdin();
  let prompt = "";
  try {
    // The field is `prompt`. Falling back to the raw body keeps this working if the payload ever
    // moves it, because the alternative is a hook that silently stops catching anything.
    prompt = JSON.parse(raw)?.prompt ?? raw;
  } catch {
    prompt = raw;
  }

  if (prompt && CATCH.some((re) => re.test(prompt))) {
    process.stdout.write(GUIDANCE);
  }
} catch {
  // Say nothing and let the prompt through.
}

process.exit(0);
