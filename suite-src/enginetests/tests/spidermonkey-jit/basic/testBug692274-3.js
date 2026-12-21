/*---
description: jit basic/testBug692274-3.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var x = -false;
switch(x) {
    case 11: 
    let y = 42;
}
switch(x) {
    case 11: 
    let y = 42;
    let z = 'ponies';
}
switch(x) {
    case 11: 
    let y = 42;
    let z = 'ponies';
    let a = false;
}

;__ce.end(undefined);
