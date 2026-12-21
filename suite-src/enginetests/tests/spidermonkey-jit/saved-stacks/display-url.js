/*---
description: jit saved-stacks/display-url.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
eval(`
  function a() {
    return b();
  }
  //# sourceURL=source-a.js
`);

eval(`
  function b() {
    return c();
  }
  //# sourceURL=source-b.js
`);

eval(`
  function c() {
    return saveStack();
  }
  //# sourceURL=source-c.js
`);

let stack = a();
print(stack);
assertEq(stack.source, "source-c.js");
assertEq(stack.parent.source, "source-b.js");
assertEq(stack.parent.parent.source, "source-a.js");

;__ce.end(undefined);
