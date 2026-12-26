/*---
description: echojs spread6.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: esm

function Foo() {}
Foo.prototype[Symbol.iterator] = function () {
    var i = 0;
    return {
        next: function () {
            return { value: i++, done: i == 10 };
        },
    };
};

var foo = new Foo();
console.log([1, ...foo][5]);

;__ce.end("4\n");
