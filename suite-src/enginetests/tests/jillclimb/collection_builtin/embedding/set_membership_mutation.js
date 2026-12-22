/*---
description: jillclimb collection_builtin::embedding::set_membership_mutation
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function exercise(method) {
  let a = new Set([1, 2]), seen = "";
  let b = {
    size: 2,
    keys() {
      throw "keys";
    },
    has(x) {
      seen += x;
      if (x === 1) {
        a.delete(2);
        a.add(3);
      }
      return x !== 2;
    },
  };
  let result = a[method](b);
  return seen + "/" + Array.from(result).join(",");
}
checkEval(exercise("difference") === "12/2" && exercise("intersection") === "13/1,3", "true");


;__ce.end(undefined);
