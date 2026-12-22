/*---
description: jillclimb regexp::regexp_literal::literals_in_isolated_realms
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function make(RegExp) {
  return /(?<bug>🐛+)/dugy;
}
const first = make(null);
const second = make(false);
const m = first.exec("🐛🐛!");
checkEval(first !== second && first.lastIndex === 4 && second.lastIndex === 0
  && m.groups.bug === "🐛🐛" && m.indices.groups.bug === m.indices[1]
  && m.indices[0][1] === 4 && second.test("🐛") && second.lastIndex === 2, "true");


;__ce.end(undefined);
