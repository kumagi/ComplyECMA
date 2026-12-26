/*---
description: lebjs statement/loops/dowhile.js
info: source=lebjs license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
let number = 0;
do {
    number++;
} while (number < 9);
Test.expect(9, number);

number = 0;
do number++;
while (
number < 3
);
Test.expect(3, number);

Test.expectError("ReferenceError", "foo is not defined", () => {
    do
    {} while (foo);
});
;__ce.end(undefined);
