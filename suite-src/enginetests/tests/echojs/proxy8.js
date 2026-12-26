/*---
description: echojs proxy8.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: none
// Proxy preventExtensions handler from kangax
var proxied = {};
var passed = false;
Object.preventExtensions(
    new Proxy(proxied, {
        preventExtensions: function (t) {
            passed = t === proxied;
            return Object.preventExtensions(proxied);
        },
    })
);
console.log(passed);

;__ce.end("true\n");
