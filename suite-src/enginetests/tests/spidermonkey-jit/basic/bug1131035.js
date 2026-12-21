/*---
description: jit basic/bug1131035.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/

function TestCase() {
  this.passed = 'x';
}
result = "pass";
for (var i = 0; i < 100; i++)
    new TestCase(result);
function Gen2(value) {}
Gen2.prototype = new TestCase();

;__ce.end(undefined);
