/*---
description: jillclimb builtin::script::date_callbacks
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let log = "";
const d = new Date(0);
const month = {
  valueOf() {
    d.setTime(86400000);
    log += "m";
    return 1;
  },
};
const stored = d.setUTCMonth(month);
const o = {
  valueOf() {
    log += "v";
    return 1;
  },
  get toISOString() {
    log += "g";
    return function() {
      if (this === o) log += "i";
      return d;
    };
  },
};
const value = Date.prototype.toJSON.call(o);
checkEval(value === d && stored === 2678400000 && d.getUTCDate() === 1 && log === "mvgi", "true");


;__ce.end(undefined);
