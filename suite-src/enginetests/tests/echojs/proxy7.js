/*---
description: echojs proxy7.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: none
// proxy isExtensible handler test from kangax
var proxied = {};
var passed = false;
Object.isExtensible(
    new Proxy(proxied, {
        isExtensible: function (t) {
            passed = t === proxied;
            return true;
        },
    })
);
console.log(passed);

;__ce.end("true\n");
