/*---
description: jillclimb builtin::script::mixed_intl_callbacks
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const date = Intl.DateTimeFormat("en", { timeZone: "UTC", year: "numeric" });
const number = Intl.NumberFormat("en", { useGrouping: false });
const compare = Intl.Collator("en", { numeric: true }).compare;
let trace = "";
const a = {
  toString() {
    trace += "a";
    return date.format.call(number, {
      valueOf() {
        trace += "d";
        return 0;
      },
    });
  },
};
const b = {
  toString() {
    trace += "b";
    return number.format.call(date, {
      valueOf() {
        trace += "n";
        return 20;
      },
    });
  },
};
checkEval(compare.call(number, a, b) > 0 && trace === "adbn", "true");


;__ce.end(undefined);
