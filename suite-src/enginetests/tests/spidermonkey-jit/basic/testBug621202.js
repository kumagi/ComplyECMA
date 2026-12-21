/*---
description: jit basic/testBug621202.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
const MAX = 10000;

var arr = [];
var str = "";
for (var i = 0; i < MAX; ++i) {
    /x/.test(str);
    str = str + 'xxxxxxxxxxxxxx';
    arr.push(str);
}

arr.length = Math.floor(MAX/3);
gc();

for (var i = 0; i < MAX; ++i) {
    /x/.test(arr[i]);
}

;__ce.end(undefined);
