/*---
description: echojs computed-props2.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: none

class Foo {
    get [Symbol.toStringTag]() {
        return "Foo";
    }
    [Symbol.iterator]() {
        console.log("i should return an iterator");
        return [1, 2, 3][Symbol.iterator]();
    }
}

var f = new Foo();
console.log(Object.prototype.toString.call(f));

for (var x of f) {
    console.log(x);
}

;__ce.end("[object Foo]\ni should return an iterator\n1\n2\n3\n");
