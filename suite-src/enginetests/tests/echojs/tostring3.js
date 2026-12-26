/*---
description: echojs tostring3.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var a = {
    toString: function () {
        return "yo";
    },
};

console.log(a.toString());

;__ce.end("yo\n");
