/*---
description: jillclimb function_source::retained_marker_boundary
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let prefix = "function f(){/*";
let text = prefix + "x".repeat(255 - prefix.length) + "\ud800\u{f0000}*/}";
checkEval(eval("(" + text + ")").toString() === text, "true");


;__ce.end(undefined);
