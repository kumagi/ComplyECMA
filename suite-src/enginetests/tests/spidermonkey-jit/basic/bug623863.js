/*---
description: jit basic/bug623863.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Contributor: Christian Holler <decoder@own-hero.net>
if (typeof gczeal === 'function') gczeal(2);
Function.prototype.prototype = function() { return 42; };
try { foo(Function); } catch (e) { }
Function.prototype.prototype = function() { return 42; };

;__ce.end(undefined);
