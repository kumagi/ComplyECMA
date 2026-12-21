/*---
description: rhino es7-array-includes.js
info: source=rhino-jstests license=MPL-2.0 rev=d83cecf
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
assertEquals(2, [1, 2, 3, 4].filter(t => [1, 2].includes(t)).length);

"success";
;__ce.end(undefined);
