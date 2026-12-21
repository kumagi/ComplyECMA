/*---
description: jit basic/bug677635.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/

index = 0;
test();
function test() {
  var [message,prettyPrinting]=[arguments,__lookupGetter__];
  message<index;
}

;__ce.end(undefined);
