/*---
description: jillclimb stack::sort_proxy
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
// Sorting through an empty proxy handler must skip missing indices.
const sparse = new Proxy({ length: 2 }, {});
checkEval(Array.prototype.sort.call(sparse) === sparse && !(0 in sparse)
  && !(1 in sparse), "true");


;__ce.end(undefined);
