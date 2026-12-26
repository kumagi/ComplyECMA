/*---
description: libjs syntax/if-statement-empty-completion.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("if statement consequent/alternate expression returns empty completion", () => {
    expect(eval("1; if (true) {}")).toBeUndefined();
    expect(eval("1; if (false) {} else {}")).toBeUndefined();
});

;__ce.end(undefined);
