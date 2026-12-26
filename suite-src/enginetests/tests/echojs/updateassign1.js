/*---
description: echojs updateassign1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var a = [],
    i = 0;
a[i++] += 5;
console.log(i);

a = [];
var b = {};
i = 0;
var j = 0;
Object.defineProperty(b, "foo", {
    get: function () {
        j++;
        return a;
    },
});
b.foo[i++] += 5;
console.log(i);
console.log(j);

;__ce.end("1\n1\n1\n");
