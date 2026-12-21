/*---
description: jit basic/bug643113.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function printBugNumber (num)
{
  print ('BUGNUMBER: ' + num);
}
try { test(); } catch (e) {}
function test()
{
  printBugNumber(typeof BUGNUMBER == 'undefined');
  1|| q + 48? new q(   printBugNumber,
                eval("var EXP_1 = new MyValuelessObject('string'); var EXP_2 = new MyValuelessObject(false); EXP_1 + EXP_2") ): 1;
}

;__ce.end(undefined);
