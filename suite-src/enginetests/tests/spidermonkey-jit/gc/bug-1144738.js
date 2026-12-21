/*---
description: jit gc/bug-1144738.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
negative:
  phase: runtime
  type: ReferenceError
---*/
// |jit-test| error: ReferenceError; --fuzzing-safe; --thread-count=1; --ion-eager
const ALL_TESTS =  [
    "CONTEXT_OBJECT_PROPERTY_DOT_REFERENCE_IS_FUNCTION",
    ];
function r(keyword, tests) {
  function Reserved(keyword, tests) {
    this.keyword = keyword;
    if (tests)
      this.tests = tests;
    else
      this.tests = ALL_TESTS;
  }
  return new Reserved(keyword, tests);
}
for (var i = 2; i >= 0; i--) {
  gc();
  gczeal(14, 17);
  [
    r("break"),
    r("case"),
    r("catch"),
    r("continue"),
    ];
  [
    r("true"),
    r("null"),
    r("each"),
    r("let")
    ];
}
Failure;

