/*---
description: rhino stringify-with-no-params-or-more-than-3-params.js
info: source=rhino-jstests license=MPL-2.0 rev=d83cecf
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
/*---
JSON.stringify() with more than three parameters should respect the first three parameters
---*/
assertEquals("[\n-\"a\"\n]" , JSON.stringify(['a'], ['a'], '-', undefined));
assertEquals("[\n-\"a\"\n]" , JSON.stringify(['a'], ['a'], '-', {}));
assertEquals(undefined, JSON.stringify())

"success"

;__ce.end(undefined);
