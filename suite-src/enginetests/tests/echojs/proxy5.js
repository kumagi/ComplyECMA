/*---
description: echojs proxy5.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: none
// kangax compat test

console.log(
    new Proxy(
        {},
        {
            get: function () {
                return 5;
            },
        }
    ).foo === 5
);

;__ce.end("true\n");
