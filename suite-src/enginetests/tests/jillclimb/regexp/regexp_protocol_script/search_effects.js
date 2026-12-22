/*---
description: jillclimb regexp::regexp_protocol_script::search_effects
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let log = "", index = -0, fail = false;
const token = {};
const input = {
  toString() {
    log += "I";
    return "ab";
  },
};
const rx = {
  get lastIndex() {
    log += "R";
    return index;
  },
  set lastIndex(n) {
    log += 1 / n < 0 ? "-" : "+";
    index = n;
  },
  get exec() {
    log += "G";
    return function(s) {
      if (this !== rx || s !== "ab") throw 42;
      log += "E";
      index = 3;
      if (fail) throw token;
      return {
        get index() {
          log += "P";
          return token;
        },
      };
    };
  },
};
const search = RegExp.prototype[Symbol.search];
const result = search.call(rx, input);
const first = result === token && 1 / index < 0 && log === "IR+GER-P";
log = "";
fail = true;
let caught = false;
try {
  search.call(rx, input);
} catch (e) {
  caught = e === token;
}
checkEval(first && caught && index === 3 && log === "IR+GE", "true");


;__ce.end(undefined);
