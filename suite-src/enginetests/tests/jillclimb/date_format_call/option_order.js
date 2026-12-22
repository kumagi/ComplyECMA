/*---
description: jillclimb date_format_call::option_order
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var log = "";
var first, second;
try {
  Intl.DateTimeFormat("en", {
    hour12: true,
    get hourCycle() {
      log += "a";
      return {
        toString() {
          log += "b";
        },
      };
    },
    get timeZone() {
      throw 1;
    },
  });
} catch (err) {
  first = err;
}
try {
  Intl.DateTimeFormat("en", {
    year: "numeric",
    get dateStyle() {
      log += "c";
      return "short";
    },
    get timeStyle() {
      log += "d";
      return "long";
    },
  });
} catch (err) {
  second = err;
}
checkEval(first instanceof RangeError && second instanceof TypeError && log === "abcd", "true");


;__ce.end(undefined);
