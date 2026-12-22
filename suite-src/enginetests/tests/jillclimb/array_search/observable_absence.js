/*---
description: jillclimb array_search::observable_absence
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let names = "",
  p = new Proxy(
    { length: 1 },
    {
      get(t, k) {
        if (k === "length") return 1;
        names += "g";
        return NaN;
      },
      has() {
        names += "h";
        return false;
      },
    },
  ),
  a = Array.prototype;
checkEval(a.indexOf.call(p, undefined) === -1 && a.includes.call(p, NaN)
  && !a.includes.call(p, undefined) && names === "hgg", "true");


;__ce.end(undefined);
