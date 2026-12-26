/*---
description: echojs template-string2.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: none

function msg(callsiteId, ...substitutions) {
    var strs = [];
    for (var i = 0, e = callsiteId.length; i < e; i++) {
        strs.push(callsiteId[i]);
        if (i < e - 1) strs.push(substitutions[i]);
    }
    return strs.join("");
}

var mundo = "world";

console.log(msg`Hello, ${mundo}!`);

;__ce.end("Hello, world!\n");
