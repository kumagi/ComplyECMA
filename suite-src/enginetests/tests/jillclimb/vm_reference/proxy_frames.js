/*---
description: jillclimb vm_reference::proxy_frames
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("var p = { v: 7 }, h = {};\nfor (var i = 0; i < 240; i++) p = new Proxy(p, h);\ntry {\n  p.v === 7;\n} catch (e) {\n  false;\n}\n"), "true");

;__ce.end(undefined);
