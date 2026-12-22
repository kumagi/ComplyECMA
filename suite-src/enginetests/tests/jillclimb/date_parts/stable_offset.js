/*---
description: jillclimb date_parts::stable_offset
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var t = 717555600000;
var options = {
  timeZone: "Europe/Lisbon",
  timeZoneName: "long",
  hourCycle: "h23",
  hour: "numeric",
};
var f = Intl.DateTimeFormat("en", options);
options.timeZoneName = "longOffset";
var n = Intl.DateTimeFormat("en-u-nu-arab", options);
checkEval(f.formatToParts(t - 1)[2].value === "Western European Summer Time"
  && f.formatToParts(t)[2].value === "Central European Standard Time"
  && n.formatToParts(t - 1)[2].value === "GMT+٠١:٠٠"
  && n.formatToParts(t)[2].value === "GMT+٠١:٠٠", "true");


;__ce.end(undefined);
