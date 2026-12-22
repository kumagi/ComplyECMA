/*---
description: jillclimb template::tagged_execution_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let f = s => s;
let a = f`\uD800${0}\xZ`;
checkEval(a[0] === "\uD800" && a[1] === undefined && a.raw[1] === "\\xZ", "true");


;__ce.end(undefined);
