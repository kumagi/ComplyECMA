/*---
description: libjs debugger-statement.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("debugger keyword", () => {
    expect("debugger").toEval();
});

;__ce.end(undefined);
