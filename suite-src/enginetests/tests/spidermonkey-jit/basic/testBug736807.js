/*---
description: jit basic/testBug736807.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function f() {
    newGlobal().eval('\
        try {\
          if (typeof gczeal === "function") \
              gczeal(2,1); \
          throw new Error();\
        } catch (e) { \
          gc(); \
          assertEq("" + e, "Error"); \
        } \
    ');
}
f({}, [1,2,4,5,6,7,8,1], new RegExp(), function() {});

;__ce.end(undefined);
