/*---
description: qjs bug493.js
info: source=quickjs-ng license=MIT rev=39a6f2e
includes: [host.js, quickjs.js]
flags: [noStrict]
---*/
// Iterator.prototype.map must not leak the original item
function* gen() {
    for (let i = 0; i < 5; i++) {
        yield { index: i };
    }
}

const mapped = gen().map(x => x.index * 2);

for (const val of mapped) {}

;__ce.end(undefined);
