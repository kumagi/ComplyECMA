/*---
description: yantra es5/Syntax/switch.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
function switchNode(c, n) {
    switch (c) {
        case 0:
            if (n)
                return 'n';
        case 1:
            return 'c';
    }
}

assert.strictEqual('n', switchNode(0, 1));
assert.strictEqual('c', switchNode(0, 0));
;__ce.end(undefined);
