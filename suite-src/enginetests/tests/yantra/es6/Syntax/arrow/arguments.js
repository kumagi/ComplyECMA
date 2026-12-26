/*---
description: yantra es6/Syntax/arrow/arguments.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
function toArray() {
    return Array.from(arguments);
}

function toArray2() {
    const a = () => Array.from(arguments);
    return a();
}


assert.strictEqual("1,2", toArray(1, 2).toString());
assert.strictEqual("1,2", toArray2(1, 2).toString());
;__ce.end(undefined);
