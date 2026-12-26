/*---
description: echojs forof2.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: esm

function foo() {}
foo.prototype[Symbol.iterator] = function () {
    var i = 0;
    return {
        next: function () {
            var d = i == 10;
            return { value: i++, done: d };
        },
    };
};

var o = new foo();
for (var x of o) {
    console.log(x);
}

;__ce.end("0\n1\n2\n3\n4\n5\n6\n7\n8\n9\n");
