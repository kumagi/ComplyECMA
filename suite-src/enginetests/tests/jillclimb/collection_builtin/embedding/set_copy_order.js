/*---
description: jillclimb collection_builtin::embedding::set_copy_order
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function exercise(method) {
  let a = new Set([1]),
    b = {
      size: 0,
      has() {},
      keys() {
        a.add(2);
        return {
          get next() {
            a.add(3);
            return () => {
              a.add(4);
              return { done: true };
            };
          },
        };
      },
    };
  let result = a[method](b);
  return a.has(4) && Array.from(result).join(",");
}
checkEval(exercise("union") === "1,2,3" && exercise("symmetricDifference") === "1,2,3"
  && exercise("difference") === "1", "true");


;__ce.end(undefined);
