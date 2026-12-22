/*---
description: jillclimb snapshot_examples::regexp::public_roundtrip
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const re = new RegExp("(?<bug>🐛+)", "yudg");
const alias = re;
function matchNext(input) {
  return alias.exec(input);
}
const m = matchNext("🐛🐛!");
checkEval(re.lastIndex === 4 && m.indices.groups.bug === m.indices[1], "true");


;__ce.end(undefined);
