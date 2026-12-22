/*---
description: jillclimb display_builtin::embedding::advertised_calendars
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const labels = new Intl.DisplayNames("en", {
  type: "calendar",
  fallback: "none",
});
const ids = Intl.supportedValuesOf("calendar");
let found = 0;
for (const id of ids) {
  const value = labels.of(id);
  if (typeof value === "string" && value !== "" && value !== id) found++;
}
let malformed = false;
try {
  labels.of("gregorian");
} catch (e) {
  malformed = e instanceof RangeError;
}
checkEval(malformed && labels.of("qqqqqq") === undefined
  && labels.of("gregory") === "Gregorian Calendar"
  && ids.length > 0 && found === ids.length, "true");


;__ce.end(undefined);
