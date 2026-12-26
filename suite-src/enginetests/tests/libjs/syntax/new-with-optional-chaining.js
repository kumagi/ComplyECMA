/*---
description: libjs syntax/new-with-optional-chaining.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
describe("parsing new expressions with optional chaining", () => {
    expect("new Object()?.foo").toEval();
    expect("new Object?.foo").not.toEval();
    expect("(new Object)?.foo").toEval();
});

;__ce.end(undefined);
