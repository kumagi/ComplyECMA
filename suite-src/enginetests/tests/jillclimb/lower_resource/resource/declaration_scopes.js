/*---
description: jillclimb lower_resource::resource::declaration_scopes
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let n = 0;
function f() {
  using r = {
    id: 4,
    [Symbol.dispose]() {
      ++n;
    },
  };
  return read();
  function read() {
    return r.id;
  }
}
checkEval(f() + n, "5");


;__ce.end(undefined);
