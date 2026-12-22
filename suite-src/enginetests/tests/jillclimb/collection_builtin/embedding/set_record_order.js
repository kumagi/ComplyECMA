/*---
description: jillclimb collection_builtin::embedding::set_record_order
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let trace = "", size = 0;
let other = Object.create(new Proxy(
  {},
  {
    get(t, p, r) {
      if (r !== other) throw "receiver";
      trace += p;
      if (p === "size")
        return {
          valueOf() {
            trace += "v";
            return size;
          },
        };
      return function(k) {
        trace += "c";
        return this === other && k === 1;
      };
    },
  },
));
let a = new Set([1]);
let short = !a.isSubsetOf(other);
size = 1;
checkEval(short && a.isSubsetOf(other) && trace === "sizevhaskeyssizevhaskeysc", "true");


;__ce.end(undefined);
