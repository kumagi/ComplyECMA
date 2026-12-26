/*---
description: libjs builtins/Set/Set.prototype.clear.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("basic functionality", () => {
    expect(Set.prototype.clear).toHaveLength(0);

    const set = new Set(["a", "b", "c"]);
    expect(set).toHaveSize(3);
    set.clear();
    expect(set).toHaveSize(0);
});

;__ce.end(undefined);
