/*---
description: echojs reflect-set1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: esm

var o = {};
var fooReceiver = { foo: "hello" };
Object.defineProperty(o, "b", {
    set: function (v) {
        console.log(this.foo);
        console.log(v);
    },
});

function test(l) {
    try {
        console.log(l());
    } catch (e) {
        console.log(e);
    }
}

test(() => Reflect.set(o, "a", 5));
test(() => o.a);
test(() => Reflect.set(o, "b", 10, fooReceiver));

;__ce.end("true\n5\nhello\n10\ntrue\n");
