/*---
description: jillclimb stack::replace_all_proxy
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
// Read flags after the symbol trap and propagate the original exception.
const marker = {};
const pattern = new Proxy(/b/g, {
  get(target, key) {
    if (key === "flags") throw marker;
    return target[key];
  },
});
let caught;
try {
  "b".replaceAll(pattern, "a");
} catch (error) {
  caught = error;
}
checkEval(caught === marker, "true");


;__ce.end(undefined);
