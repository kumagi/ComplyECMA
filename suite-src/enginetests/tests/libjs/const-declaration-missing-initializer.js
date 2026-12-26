/*---
description: libjs const-declaration-missing-initializer.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("missing initializer in 'const' variable declaration is syntax error", () => {
    expect("const foo").not.toEval();
    expect("const foo = 1, bar").not.toEval();
    expect("const foo = 1, bar, baz = 2").not.toEval();
});

;__ce.end(undefined);
