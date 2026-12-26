/*---
description: echojs arguments2.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
function argfunc(a, b) {
    console.log(arguments.length);
    console.log(arguments.a);
    console.log(arguments[0]);
}

argfunc(1);

;__ce.end("1\nundefined\n1\n");
