/*---
description: jit auto-regress/bug813029.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-64-4fddb9923ef0-linux
// Flags: --ion-eager
//

function printBugNumber (num) {
  BUGNUMBER = num;
}
gcslice(1)
schedulegc(this);
gcslice(2);
var BUGNUMBER = ("one");
printBugNumber();

;__ce.end(undefined);
