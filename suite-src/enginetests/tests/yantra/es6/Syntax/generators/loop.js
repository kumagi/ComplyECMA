/*---
description: yantra es6/Syntax/generators/loop.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var a = { a: 1, b: 2 };
var r = [];

function* m() {
    yield 1;
    if (a) {
        for (var i in a) {
            if (a.hasOwnProperty(i)) {
                if (i === 'a')
                    continue;
                try {
                    r.push(i);
                } catch (e) {
                    console.log(e);
                }
            }
        }
    }
    yield 2;
}
assert.strictEqual(Array.from(m()).toString(), '1,2');
;__ce.end(undefined);
