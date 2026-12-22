/*---
description: jillclimb stack::flat_proxy
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const result = Array.prototype.flat.call(new Proxy([4, 2], {}));
checkEval(result.length === 2 && result[0] === 4 && result[1] === 2, "true");


;__ce.end(undefined);
