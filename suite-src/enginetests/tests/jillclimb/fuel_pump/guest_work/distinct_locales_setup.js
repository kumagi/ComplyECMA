/*---
description: jillclimb fuel_pump::guest_work::distinct_locales_setup
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let reads = 0;
const tags = Array.from({ length: 64 }, (_, i) => "en-x-" + i);
checkEval(tags.push({
  toString() {
    ++reads;
    return "EN-x-0";
  },
}), "65");


;__ce.end(undefined);
