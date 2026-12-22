/*---
description: jillclimb lower_iteration::iteration::call_target_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("let xs={ [Symbol.iterator](){ return this },\n             next(){return {get value(){throw 19}}} };\n         try{for(f() of xs);}catch(e){e===19}"), "true");

;__ce.end(undefined);
