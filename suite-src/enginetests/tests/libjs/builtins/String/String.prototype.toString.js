/*---
description: libjs builtins/String/String.prototype.toString.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("basic functionality", () => {
    expect(String.prototype.toString).toHaveLength(0);

    expect("".toString()).toBe("");
    expect("hello friends".toString()).toBe("hello friends");
});

test("UTF-16", () => {
    expect("😀".toString()).toBe("😀");
    expect("😀😀😀".toString()).toBe("😀😀😀");
});

;__ce.end(undefined);
