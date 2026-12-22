/*---
description: jillclimb duration_format_builtin::prototype_and_defaults
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function Other() {}
const saved = Intl.DurationFormat.prototype;
Object.defineProperty(Object.prototype, "style", {
  get() {
    return "narrow";
  },
});
const f = Reflect.construct(Intl.DurationFormat, ["en"], Other);
checkEval(Object.getPrototypeOf(f) === Other.prototype
  && saved.format.call(f, "PT2S") === "2 sec"
  && new Intl.DurationFormat("en", {}).format("PT2S") === "2s", "true");


;__ce.end(undefined);
