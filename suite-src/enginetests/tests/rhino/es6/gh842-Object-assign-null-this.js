/*---
description: rhino es6/gh842-Object-assign-null-this.js
info: source=rhino-jstests license=MPL-2.0 rev=d83cecf
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// https://github.com/mozilla/rhino/issues/842
assertEquals(new Number(1), Object.assign(1, 2, 3, 4));
assertEquals(new Number(1), Object.assign.apply(null, [1, 2, 3, 4]));

"success";

;__ce.end(undefined);
