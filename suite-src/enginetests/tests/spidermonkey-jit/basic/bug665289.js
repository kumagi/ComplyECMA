/*---
description: jit basic/bug665289.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
delete this.Function;
a = evalcx("lazy");
a["Object"] = this;
if (typeof a.isPrototypeOf == "") {}

;__ce.end(undefined);
