/*---
description: jillclimb compatibility::corpus::formats
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
// Named locales have a different wire representation from the English
// default. Save both their resolved options and observable results.
const elapsed = new Intl.DurationFormat("de", {style: "digital", fractionalDigits: 2});
const relative = new Intl.RelativeTimeFormat("de", {numeric: "always"});
const clock = new Intl.DateTimeFormat("de", {
    timeZone: "UTC", second: "numeric", fractionalSecondDigits: 3
});
function sample() {
    return [elapsed.format("PT1M1.239S"), relative.format(-1, "day"), clock.format(123)];
}
const original = sample();
checkEval(original[1].includes("1") && original[2].includes("123"), "true");


;__ce.end(undefined);
