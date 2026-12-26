/*---
description: libjs builtins/Map/Map.prototype.clear.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("basic functionality", () => {
    expect(Map.prototype.clear).toHaveLength(0);

    const map = new Map([
        ["a", 0],
        ["b", 1],
        ["c", 2],
    ]);
    expect(map).toHaveSize(3);
    map.clear();
    expect(map).toHaveSize(0);
});

;__ce.end(undefined);
