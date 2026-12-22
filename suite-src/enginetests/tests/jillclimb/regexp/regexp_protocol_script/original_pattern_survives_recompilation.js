/*---
description: jillclimb regexp::regexp_protocol_script::original_pattern_survives_recompilation
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const re = /(q)/ig;
Object.defineProperty(re, "source", {
  get() {
    throw 1;
  },
});
const it = "Qq".matchAll(re);
let failed = false;
try {
  re.compile("[", "i");
} catch (e) {
  failed = e instanceof SyntaxError;
}
if (!failed || "xQ".search(re) !== 1) throw 2;
const out = "Qq".replace(re, (match, capture, pos) => {
  if (pos === 0) re.compile("z", "y");
  return pos + capture;
});
checkEval(out === "0Q1q" && re.exec("z")[0] === "z"
  && it.next().value[1] === "Q" && it.next().value[1] === "q" && it.next().done, "true");


;__ce.end(undefined);
