/*---
description: lebjs builtins/Array/Array.prototype.join.js
info: source=lebjs license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9];
Test.expect("1,2,3,4,5,6,7,8,9", arr.join())
Test.expect("1|2|3|4|5|6|7|8|9", arr.join("|"))
Test.expect("", [].join())
;__ce.end(undefined);
