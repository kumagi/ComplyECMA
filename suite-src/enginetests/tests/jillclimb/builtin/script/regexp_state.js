/*---
description: jillclimb builtin::script::regexp_state
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const re = new RegExp("(ab)", "g");
const hit = re.exec("xabab");
checkEval(hit[0] === "ab" && hit[1] === "ab" && hit.index === 1
  && re.lastIndex === 3 && re.test("xabab") && re.lastIndex === 5
  && !re.test("xabab") && re.lastIndex === 0, "true");


;__ce.end(undefined);
