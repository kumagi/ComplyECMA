/*---
description: brimstone regression/000005.js
info: source=brimstone license=MIT rev=
includes: [t262-assert.js]
flags: [noStrict]
---*/

switch (1) {
  case 1:
    let x = 1;
    function captures() { x }
    break;
}
