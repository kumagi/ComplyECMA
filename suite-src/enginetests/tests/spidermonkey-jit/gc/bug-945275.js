/*---
description: jit gc/bug-945275.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function TestCase(n) {
  this.name = undefined;
  this.description = undefined;
}
gczeal(7,1);
eval("\
function reportCompare() new TestCase;\
reportCompare();\
Object.defineProperty(Object.prototype, 'name', {});\
reportCompare();\
");

;__ce.end(undefined);
