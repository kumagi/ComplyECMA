/*---
description: jillclimb date_format_call::temporal::zoned_options
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var z = new Temporal.ZonedDateTime(0n, "UTC", "japanese");
var log = "", a, b, c;
try {
  z.toLocaleString("en", {
    get hourCycle() {
      log += "h";
      return "h23";
    },
    get timeZone() {
      log += "z";
      return {
        toString() {
          throw 1;
        },
      };
    },
    get year() {
      throw 2;
    },
  });
} catch (e) {
  a = e;
}
try {
  z.toLocaleString("en", {
    get timeZone() {
      log += "u";
    },
    get timeStyle() {
      log += "t";
    },
  });
} catch (e) {
  b = e;
}
try {
  z.toLocaleString("en", {
    get timeZone() {
      throw z;
    },
  });
} catch (e) {
  c = e;
}
checkEval(log === "hzut" && a instanceof TypeError && b instanceof RangeError && c === z, "true");


;__ce.end(undefined);
