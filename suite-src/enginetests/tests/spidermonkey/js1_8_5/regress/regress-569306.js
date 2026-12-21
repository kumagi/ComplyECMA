/*---
description: sm js1_8_5/regress/regress-569306.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-js1_8_5-shell.js, sm-shell.js]
flags: [noStrict]
---*/
function f() {}
var g = new Function();
delete Function;
function h() {}

assertEq(f.__proto__, g.__proto__);
assertEq(g.__proto__, h.__proto__);
assertEq(false, "Function" in this);

reportCompare("ok", "ok", "bug 569306");

;__ce.end(undefined);
