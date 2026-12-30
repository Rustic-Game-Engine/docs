// Old external links can contain fragments that never reach the static server.
const moved: Record<string, Record<string, string>> = {
  "guides/physics": {
    "hang-a-cube-from-a-spring": "guides/physics/mechanics",
    "what-each-group-does": "guides/physics/mechanics",
  },
  "guides/custom-installer": {
    "design-and-launch": "guides/custom-installer/companion",
    "http-contract": "guides/custom-installer/companion",
    "limits-and-troubleshooting": "guides/custom-installer/companion",
    "script-installer-logic-in-other-languages": "guides/custom-installer/companion",
  },
  "guides/editor/plugins": {
    "main-lua": "guides/editor/plugins/authoring",
    "plugin-json": "guides/editor/plugins/authoring",
    "request-and-reply": "guides/editor/plugins/authoring",
  },
  "guides/editor/build-project": {
    "add-a-javascript-or-typescript-app": "building/web",
    "c-example": "building/windows",
    "custom-ui-in-scripts-install-windows": "building/windows",
    "custom-uninstaller-ui-windows": "building/windows",
    "html-css-javascript-example": "building/windows",
    "preview-locally": "building/web",
    "resolution-and-aspect-ratio-1": "guides/editor/build-project#resolution-and-aspect-ratio",
    "hosted-runtime-all-scripting-languages": "building/web#playable-website",
    "static-webassembly": "building/web#playable-website",
  },
};

export function movedSection(slug: string, fragment: string) {
  if (slug.startsWith("api/")) {
    if (fragment === "execution-behavior") return slug + "#return-and-timing";
    if (fragment === "setup-and-usage") return slug + "#language-examples";
  }
  const entries = moved[slug];
  if (!entries || !Object.hasOwn(entries, fragment)) return;
  const target = entries[fragment];
  return target.includes("#") ? target : target + "#" + fragment;
}
