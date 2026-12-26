/*---
description: echojs ctor1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
function test1() {
    return 5;
}
function test2() {
    return new Number(5);
}

console.log(new test1().toString());
console.log(new test2().toString());

;__ce.end("[object Object]\n5\n");
