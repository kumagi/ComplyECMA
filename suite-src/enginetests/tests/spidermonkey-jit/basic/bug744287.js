/*---
description: jit basic/bug744287.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function callbackfn(v) {
  gczeal(4);
  return arr[0] + (Uint8ClampedArray);
}
arr = [1,2,3,4,5];
arr = arr.map(callbackfn);

;__ce.end(undefined);
