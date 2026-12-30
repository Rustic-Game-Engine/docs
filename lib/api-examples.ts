import exampleData from "./api-example-data.json";

import { exampleLanguages } from "./script-languages";
export { exampleLanguages } from "./script-languages";
const fences = ["lua", "javascript", "python", "cpp", "csharp", "lua", "c", "java", "php", "javascript"];
type Example = { title: string; note: string; examples: Record<string, string> };
const examples: Record<string, Example[]> = exampleData;

const exampleSetup = "Callback body for Start/on_start. [Register a behavior and set up imports](/docs/guides/gameplay-actions/language-bindings) before running it.";
const helpers = {
  on_done: 'static void on_done(void) { rustic.log("info", "done"); }',
  on_sample: 'static void on_sample(RusticValue value) { (void)value; rustic.log("info", "sample received"); }',
  on_event: 'static void on_event(const RusticValue *args, size_t count) { (void)args; (void)count; rustic.log("info", "event received"); }',
};

export function bindingSetup(language: string, code: string) {
  if (language === "C") {
    const used = Object.entries(helpers).filter(([name]) => code.includes(name)).map(([, body]) => body);
    return "Include `rustic.h`." + (used.length ? "\n\nDefine these callbacks before `on_start` at file scope.\n\n```c\n" + used.join("\n") + "\n```" : "");
  }
  if (language === "C++") return "Include `rustic.hpp`.";
  if (language === "C#") return "Add `using static Rustic;` to the script.";
  if (language === "Java") return "Use a subclass of `Rustic`.";
  if (language === "PHP") return "Require `rustic.php` and declare the SDK globals used by the callback.";
  if (language === "HTML / inline JS") return "Put the callback inside an inline script in a linked HTML file under `ui/`.";
  if (language === "Python") return "Import the services used here from `rustic`.";
  return "";
}

function prerequisites(topic: string, entry: Example) {
  const body = Object.values(entry.examples).join("\n");
  const notes = [];
  if (body.includes("assets/music.ogg")) notes.push("Include assets/music.ogg in the Play snapshot.");
  if (body.includes("Reveal")) notes.push("Use the [Reveal animation fixture](/docs/api/animation) with its Halfway marker.");
  if (topic === "camera-actions") notes.push("Use a perspective camera named Camera. Create Target for follow operations.");
  if (topic === "physics-actions/forces") notes.push("Attach to an unanchored collidable Part.");
  if (topic === "ease" || topic === "tween") notes.push("Use an anchored Part so gravity does not compete with the tween.");
  if (topic === "clock") notes.push("Run clock controls separately. Timers cannot advance while paused.");
  return notes.join(" ");
}

const entitySetup = "Run inside Start/on_start on a live scene object. For a UI or global behavior, pass a live entity ID in place of its synthetic owner. See [Entity foundations](/docs/guides/entity-foundations).";
function languageBlocks(entry: Example, heading: string): string {
  return exampleLanguages.map((language, index) => {
    const code = entry.examples[language];
    if (!code?.trim()) throw new Error(`Missing ${language} example for ${entry.title}`);
    return `${heading}${language}\n\n\`\`\`${fences[index]}\n${code}\n\`\`\`\n\n${bindingSetup(language, code)}`;
  }).join("\n\n");
}

export function buildCallExamples(topic: string, name: string): string {
  const entries = examples[topic];
  if (!entries) return "";
  const entry = entries.find((entry) => entry.title.split(" / ").includes(name));
  if (!entry) throw new Error(`Missing examples for ${topic}/${name}`);
  return `${topic === "entity-foundations" ? entitySetup : exampleSetup}\n\n${prerequisites(topic, entry)}\n\n${entry.note ? entry.note + "\n\n" : ""}${languageBlocks(entry, "### ")}`;
}

export function buildFunctionExamples(topic: string): string {
  const entries = examples[topic];
  if (!entries) return "";
  return `\n\n## Examples for every function\n\n${topic === "entity-foundations" ? entitySetup : exampleSetup}\n\n${entries.map((entry) => {
    const blocks = languageBlocks(entry, `#### ${entry.title} — `);
    return `### ${entry.title}\n\n${prerequisites(topic, entry)}\n\n${entry.note ? entry.note + "\n\n" : ""}${blocks}`;
  }).join("\n\n")}`;
}
