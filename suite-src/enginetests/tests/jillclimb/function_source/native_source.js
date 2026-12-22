/*---
description: jillclimb function_source::native_source
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var original = Object;
Object = 42;
checkEval(original.toString(), "function Object() { [native code] }");


;__ce.end(undefined);
