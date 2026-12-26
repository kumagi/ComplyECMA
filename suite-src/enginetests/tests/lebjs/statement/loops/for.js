/*---
description: lebjs statement/loops/for.js
info: source=lebjs license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
let num = 0;
for (
    let i = 1;
    i < 7;
    i++
)
{
    num += i
}

Test.expectError("ReferenceError", "i is not defined", () => i);

Test.expect(21, num)
num = null;
for (; false;) {
    num = 6000
}

Test.expect(null, num)
;__ce.end(undefined);
