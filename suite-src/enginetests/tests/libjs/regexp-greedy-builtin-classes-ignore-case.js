/*---
description: libjs regexp-greedy-builtin-classes-ignore-case.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("greedy \\w and \\W do not apply unicode ignore-case behavior without /u", () => {
    expect(/\w/i.exec("ſ")).toBeNull();
    expect(/\w+/i.exec("ſ")).toBeNull();

    expect(/\W+/i.exec("a😀ſZ")[0]).toBe("😀ſ");
});

;__ce.end(undefined);
