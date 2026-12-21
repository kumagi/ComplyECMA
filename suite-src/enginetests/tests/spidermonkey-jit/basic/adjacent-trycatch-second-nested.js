/*---
description: jit basic/adjacent-trycatch-second-nested.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
try { }
catch (e) { }

try { throw 2; }
catch (e)
{
  try { throw 3; }
  catch (e2) { }
}

;__ce.end(undefined);
