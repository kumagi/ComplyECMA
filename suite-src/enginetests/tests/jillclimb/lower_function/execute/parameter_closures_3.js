/*---
description: jillclimb lower_function::execute::parameter_closures_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const f = (x = 2, get = () => x) => x + get();
checkEval(f(), "4");


;__ce.end(undefined);
