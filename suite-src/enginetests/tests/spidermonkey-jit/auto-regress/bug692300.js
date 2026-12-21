/*---
description: jit auto-regress/bug692300.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-64-38a487da2def-linux
// Flags:
//

var x = newGlobal().Date;
var OBJ = new MyObject( new x(0) );
try { eval("OBJ.valueOf()"); } catch(exc1) {}
function MyObject( value ) {
  this.valueOf = x.prototype.valueOf;
}

;__ce.end(undefined);
