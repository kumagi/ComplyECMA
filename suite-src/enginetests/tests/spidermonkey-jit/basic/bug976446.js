/*---
description: jit basic/bug976446.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/

try {

function f() {}
f("".match(/(?:(?=g)).{2147483648,}/ + (/[]/)), null);

} catch (e) {} // Yarr throws on the above regexp

var re = new RegExp("a[\x01-\\xDE]+M", "gi");
re.exec("");

var re = new RegExp("a[\x01-\\u00b8]+?c", "gi");
re.exec("");

var re = new RegExp("a[\x01-\\u00f8]?c", "gi");
re.exec("");

;__ce.end(undefined);
