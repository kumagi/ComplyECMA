/*---
description: jillclimb array_join::public::abrupt_and_nested_elements
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const mark = {};
let last = 0;
function join(n) {
  const p = new Proxy([1, 2], {
    get(t, k) {
      if (k === "1") {
        ++last;
        return "x";
      }
      if (k !== "0") return t[k];
      if (n === 1) throw mark;
      try {
        return join(n - 1);
      } catch (e) {
        if (e === mark) return "a";
        throw e;
      }
    },
  });
  return Array.prototype.join.call(p, "");
}
checkEval(join(40).length === 40 && last === 39, "true");


;__ce.end(undefined);
