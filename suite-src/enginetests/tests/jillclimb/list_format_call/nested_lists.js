/*---
description: jillclimb list_format_call::nested_lists
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const f = new Intl.ListFormat();
function recurse(n) {
  if (n === 0) return "ok";
  let done = false;
  const xs = {
    [Symbol.iterator]() {
      return this;
    },
    next() {
      if (done) return { done: true };
      done = true;
      return { value: recurse(n - 1) };
    },
  };
  return f.format(xs);
}
let result;
try {
  result = recurse(120);
} catch (e) {
  result = "caught";
}
checkEval(result === "ok", "true");


;__ce.end(undefined);
