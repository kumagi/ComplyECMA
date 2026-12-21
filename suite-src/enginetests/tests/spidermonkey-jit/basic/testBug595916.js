/*---
description: jit basic/testBug595916.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
(function () {
    try {
        eval("\
          for each(let d in[0,0,0,0,0,0,0,0]) {\
            for(let b in[0,0]) {}\
          }\
        ")
    } catch (e) {}
})()


;__ce.end(undefined);
