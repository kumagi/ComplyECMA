/*---
description: jit generators/bug931414.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-ecma_6-shell.js, sm-lib-asserts.js, sm-lib-iteration.js, sm-shell.js]
flags: [noStrict]
negative:
  phase: runtime
  type: TypeError
---*/
// |jit-test| error: is undefined

load(libdir + "iteration.js");

function iterable() {
  var iterable = {};
  iterable[Symbol.iterator] = () => ({next: () => void 0});
  return iterable;
}

(function*(){yield*iterable()}()).next();
