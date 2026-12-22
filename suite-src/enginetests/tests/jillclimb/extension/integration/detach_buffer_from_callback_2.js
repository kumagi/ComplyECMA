/*---
description: jillclimb extension::integration::detach_buffer_from_callback_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("try {\n  detach(b);\n} catch (e) {\n  1;\n}\n"), "1");

;__ce.end(undefined);
