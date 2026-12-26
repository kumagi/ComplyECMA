/*---
description: libjs regexp-lookbehind-greedy-backtracking.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("greedy lookbehind backtracking makes progress at end of input", () => {
    expect(/(?<=a.?)/.exec("b")).toBeNull();

    let match = /(?<=a.?)/.exec("ab");
    expect(match).not.toBeNull();
    expect(match[0]).toBe("");
    expect(match.index).toBe(1);
});

;__ce.end(undefined);
