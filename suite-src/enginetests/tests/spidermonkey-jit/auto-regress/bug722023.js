/*---
description: jit auto-regress/bug722023.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-64-8a59519e137e-linux
// Flags: -m -n -a
//

var obj = new Object();
var index = [ (null ), 1073741824, 1073741825 ];
for (var j in index) {
  testProperty(index[j]);
}
function testProperty(i) {
  actual = obj[String(i)];
}

;__ce.end(undefined);
