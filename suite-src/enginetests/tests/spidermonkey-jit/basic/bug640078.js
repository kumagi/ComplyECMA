/*---
description: jit basic/bug640078.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
eval("\
  try{}\
  catch(w if(function(){})){4067286856}\
")

;__ce.end(undefined);
