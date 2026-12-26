/*---
description: echojs proxy1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: none
// from MDN

var handler = {
    get: function (target, name) {
        return name in target ? target[name] : 37;
    },
};

var p = new Proxy({}, handler);
p.a = 1;
p.b = undefined;

console.log(p.a, p.b); // 1, undefined
console.log("c" in p, p.c); // false, 37

;__ce.end("1 undefined\nfalse 37\n");
