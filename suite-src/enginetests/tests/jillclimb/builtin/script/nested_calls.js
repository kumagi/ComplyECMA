/*---
description: jillclimb builtin::script::nested_calls
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let trace = "";
const key = {
  toString() {
    trace += "s";
    return encodeURIComponent({
      toString() {
        trace += "u";
        return "a b";
      },
    });
  },
};
const array = new Array(Symbol.for("a%20b"), 9);
const offset = {
  valueOf() {
    trace += "i";
    return 0;
  },
};
const position = array.indexOf(Symbol.for(key), offset);
checkEval(position === 0 && trace === "sui" && Array.isArray(array), "true");


;__ce.end(undefined);
