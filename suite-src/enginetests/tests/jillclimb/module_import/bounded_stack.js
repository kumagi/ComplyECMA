/*---
description: jillclimb module_import::bounded_stack
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let left = 256;
let attrs = {
  get key() {
    if (--left) go();
    return null;
  },
};
let spec = {
  toString() {
    return "dep";
  },
};
function go() {
  return import(spec, {
    get with() {
      return attrs;
    },
  });
}
go();
checkEval(left, "0");


;__ce.end(undefined);
