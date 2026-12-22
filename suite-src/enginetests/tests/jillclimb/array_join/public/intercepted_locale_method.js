/*---
description: jillclimb array_join::public::intercepted_locale_method
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const opts = {};
const proto = new Proxy(
  {},
  {
    get(t, k, r) {
      if (k !== "toLocaleString" || r !== 7) throw 1;
      return function(l, o) {
        "use strict";
        if (this !== r || l !== "en" || o !== opts) throw 2;
        return "seven";
      };
    },
  },
);
delete Number.prototype.toLocaleString;
Object.setPrototypeOf(Number.prototype, proto);
checkEval([7, null].toLocaleString("en", opts) === "seven,"
  && new Int8Array([7]).toLocaleString("en", opts) === "seven", "true");


;__ce.end(undefined);
