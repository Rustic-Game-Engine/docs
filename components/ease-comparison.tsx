"use client";

import { useState, useSyncExternalStore } from "react";
import { apiCategories } from "../lib/api-reference";
import { sampleEase } from "../lib/easing";

const curves = apiCategories.find(category => category.slug === "api/ease")!.calls.map(call => {
  const name = call.signature.slice(5);
  const points = Array.from({ length: 201 }, (_, i) => i + "," + (150 - 100 * sampleEase(name, i / 200))).join(" ");
  return { name, points, slug: call.slug };
});

// The static preview is readable before hydration. Enable the control only
// when React can actually update the plots in response to a selection.
const subscribe = () => () => {};
export function EaseComparison() {
  const interactive = useSyncExternalStore(subscribe, () => true, () => false);
  const [progress, setProgress] = useState(25);
  return <section aria-label="Easing comparison">
    <label className="curve-control">Elapsed time {progress}%
      <input disabled={!interactive} type="range" min="0" max="100" value={progress} onChange={event => setProgress(Number(event.target.value))} />
    </label>
    <div className="curves">{curves.map(({ name, points, slug }) => {
      const value = sampleEase(name, progress / 100);
      return <figure key={name} id={"ease-" + name.toLowerCase()}>
        <figcaption><a href={"#ease-" + name.toLowerCase()}>Ease.{name}</a></figcaption>
        <svg viewBox="-6 0 212 200" role="img" aria-label={name + " progress compared with linear movement"}>
          <path d="M0 50H200 M0 150H200 M0 150L200 50" fill="none" stroke="currentColor" strokeDasharray="3 4" />
          <polyline fill="none" points={points} stroke="var(--rust-deep)" strokeWidth="3" />
          <circle cx={progress * 2} cy={150 - value * 100} r="5" fill="currentColor" />
        </svg>
        <span>{(100 * value).toFixed(1)}% · <a href={"/docs/" + slug}>Example</a></span>
      </figure>;
    })}</div>
  </section>;
}
