/*---
description: jillclimb lower_ref::call_assignment_8
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("let n=0; function f(){throw 17} try{ f() = (++n) }catch(e){e+n}"), "17");

;__ce.end(undefined);
