/*---
description: echojs arguments1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
function argtostringfunc() {
    //  console.log (arguments.toString());
}

function argfunc() {
    console.log(arguments.length);
}

argtostringfunc();
argfunc(1);
argfunc(1, 2);
argfunc(1, 2, 3);
argfunc(1, 2, 3, 4);

;__ce.end("1\n2\n3\n4\n");
