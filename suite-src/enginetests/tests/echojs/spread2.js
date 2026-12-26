/*---
description: echojs spread2.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: esm

// this file should fail with a syntax error due to the arguments usage
function foo(...args) {
    console.log(arguments.length);
}

;__ce.end("");
