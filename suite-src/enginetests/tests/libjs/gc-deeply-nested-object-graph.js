/*---
description: libjs gc-deeply-nested-object-graph.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("garbage collection of a deeply-nested object graph", () => {
    let root = {};
    let o = root;

    for (let i = 0; i < 200_000; ++i) {
        o.next = {};
        o = o.next;
    }

    gc();
});

;__ce.end(undefined);
