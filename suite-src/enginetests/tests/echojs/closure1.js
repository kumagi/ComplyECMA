/*---
description: echojs closure1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var debug = function () {
    console.log("hi");
};

function bar() {
    return debug;
}

bar()();

;__ce.end("hi\n");
