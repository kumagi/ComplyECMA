/*---
description: jit basic/object-lookup-shadowing.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var x = {get prop() { return 2; }, set prop(v) {}};
var y = {__proto__: x, prop: 1};

assertEq(y.__lookupGetter__("prop"), undefined);
assertEq(y.__lookupSetter__("prop"), undefined);

;__ce.end(undefined);
