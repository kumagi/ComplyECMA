/*---
description: jit basic/error-toString.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var errorToString = Error.prototype.toString;


assertEq(errorToString.call({message: "", name: ""}), "");
assertEq(errorToString.call({name: undefined, message: ""}), "Error");
assertEq(errorToString.call({name: "Test", message: undefined}), "Test");
assertEq(errorToString.call({name: "Test", message: ""}), "Test");
assertEq(errorToString.call({name: "", message: "Test"}), "Test");
assertEq(errorToString.call({name: "Test", message: "it!"}), "Test: it!");

;__ce.end(undefined);
