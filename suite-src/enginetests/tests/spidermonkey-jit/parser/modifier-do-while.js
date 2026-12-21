/*---
description: jit parser/modifier-do-while.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
do 1
while(false);

do if (1) {
} while(false);

do if (1) 1
while(false);

do try {
} catch(ex) {
} while(false);

;__ce.end(undefined);
