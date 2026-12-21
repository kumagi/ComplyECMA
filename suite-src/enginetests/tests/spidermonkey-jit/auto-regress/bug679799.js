/*---
description: jit auto-regress/bug679799.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-64-2d95fc517e57-linux
// Flags: -m -n -a
//

function test()
{
  var x = { "0": 3, "-0": 7 };
  try {
    delete x["-0"];
    if ("-0" in x)
      throw "0 not in x after insertion of 0 property";
    this ["-0"] = 7;
  } catch(ex) {}
}
test();
test();

;__ce.end(undefined);
