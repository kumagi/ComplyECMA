/*---
description: jillclimb template::tagged_execution_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let f = function(s, v) {
  return this === obj && v === obj;
};
let obj = { tag: f };
checkEval((obj.tag)`${obj}`, "true");


;__ce.end(undefined);
