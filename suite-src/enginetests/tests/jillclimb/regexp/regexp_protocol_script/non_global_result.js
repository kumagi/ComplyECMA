/*---
description: jillclimb regexp::regexp_protocol_script::non_global_result
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const result = {
  get 0() {
    throw 1;
  },
};
let flags, n = 0, log = "";
function make(src, f) {
  if (src !== rx || f !== "71") throw 2;
  log += "C";
  return rx;
}
const rx = {
  constructor: { [Symbol.species]: make },
  get flags() {
    log += "F";
    return {
      toString() {
        log += "T";
        return flags;
      },
    };
  },
  exec(s) {
    if (this !== rx || s !== "undefined") throw 3;
    n++;
    return result;
  },
};
flags = 71;
const match = RegExp.prototype[Symbol.match];
const a = match.call(rx);
const it = RegExp.prototype[Symbol.matchAll].call(rx);
const b = it.next();
flags = Symbol.iterator;
let caught = false;
try {
  match.call(rx);
} catch (e) {
  caught = e instanceof TypeError;
}
checkEval(n === 2 && a === result && !b.done && b.value === result
  && it.next().done && caught && log === "FTFTCFT", "true");


;__ce.end(undefined);
