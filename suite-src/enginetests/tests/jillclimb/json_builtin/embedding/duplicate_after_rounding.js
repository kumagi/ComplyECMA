/*---
description: jillclimb json_builtin::embedding::duplicate_after_rounding
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const obj = JSON.parse(
  "{\"n\":9007199254740992,\"\\u006e\":9007199254740993}",
  (k, v, c) => k === "n" ? BigInt(c.source) : v,
);
checkEval(obj.n === 9007199254740993n, "true");


;__ce.end(undefined);
