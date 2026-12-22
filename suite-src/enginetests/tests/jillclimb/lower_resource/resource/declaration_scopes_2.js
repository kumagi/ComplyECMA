/*---
description: jillclimb lower_resource::resource::declaration_scopes_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let n = 0;
switch (1) {
  case 1: {
    using r = {
      [Symbol.dispose]() {
        n = 7;
      },
    };
    break;
  }
  default:
    n = 3;
}
checkEval(n, "7");


;__ce.end(undefined);
