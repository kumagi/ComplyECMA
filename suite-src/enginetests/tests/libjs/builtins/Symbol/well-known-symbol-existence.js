/*---
description: libjs builtins/Symbol/well-known-symbol-existence.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("basic functionality", () => {
    expect(Symbol).toHaveProperty("iterator");
    expect(Symbol).toHaveProperty("asyncIterator");
    expect(Symbol).toHaveProperty("match");
    expect(Symbol).toHaveProperty("matchAll");
    expect(Symbol).toHaveProperty("replace");
    expect(Symbol).toHaveProperty("search");
    expect(Symbol).toHaveProperty("split");
    expect(Symbol).toHaveProperty("hasInstance");
    expect(Symbol).toHaveProperty("isConcatSpreadable");
    expect(Symbol).toHaveProperty("unscopables");
    expect(Symbol).toHaveProperty("species");
    expect(Symbol).toHaveProperty("toPrimitive");
    expect(Symbol).toHaveProperty("toStringTag");
    expect(Symbol).toHaveProperty("dispose");
});

;__ce.end(undefined);
