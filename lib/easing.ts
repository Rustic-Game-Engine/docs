// Mirrors engine-core/src/gameplay/ease.rs at 3dc66c67. Keep endpoint
// handling separate because Expo and Elastic approach but don't reach zero.
const powers: Record<string, number> = { Quad: 2, Cubic: 3, Quart: 4, Quint: 5 };

function bounce(t: number) {
  if (t < 1 / 2.75) return 7.5625 * t * t;
  if (t < 2 / 2.75) return 7.5625 * (t - 1.5 / 2.75) ** 2 + .75;
  if (t < 2.5 / 2.75) return 7.5625 * (t - 2.25 / 2.75) ** 2 + .9375;
  return 7.5625 * (t - 2.625 / 2.75) ** 2 + .984375;
}

export function sampleEase(name: string, t: number) {
  if (Number.isNaN(t) || t <= 0) return 0;
  if (t >= 1) return 1;
  if (name === "Linear") return t;
  const both = name.startsWith("InOut");
  const family = name.replace(/^(InOut|In|Out)/, "");
  const inward = (x: number) => {
    if (powers[family]) return x ** powers[family];
    switch (family) {
      case "Sine": return 1 - Math.cos(x * Math.PI / 2);
      case "Expo": return 2 ** (10 * x - 10);
      case "Circ": return 1 - Math.sqrt(1 - x * x);
      case "Back": {
        const c = 1.70158 * (both ? 1.525 : 1);
        return (c + 1) * x ** 3 - c * x * x;
      }
      case "Elastic": return -(2 ** (10 * x - 10)) *
        Math.sin((10 * x - (both ? 11.125 : 10.75)) * 2 * Math.PI / (both ? 4.5 : 3));
      case "Bounce": return 1 - bounce(1 - x);
      default: throw new Error("Unknown easing curve " + name);
    }
  };
  if (both) return t < .5 ? inward(2 * t) / 2 : 1 - inward(2 - 2 * t) / 2;
  return name.startsWith("Out") ? 1 - inward(1 - t) : inward(t);
}
