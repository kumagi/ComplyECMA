/*---
description: echojs array30.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: esm

var arr = ["this", "is", "a", "dummy", "array"];
var iter;
console.log(arr.toString());

// 1. Go for keys()

var keys = arr.keys();
while (!(iter = keys.next()).done) console.log(iter.value);

// 2. Go for values()
var values = arr.values();
while (!(iter = values.next()).done) console.log(iter.value);

// 3. Go for entries()
var entries = arr.entries();
while (!(iter = entries.next()).done) console.log(iter.value.toString());

;__ce.end("this,is,a,dummy,array\n0\n1\n2\n3\n4\nthis\nis\na\ndummy\narray\n0,this\n1,is\n2,a\n3,dummy\n4,array\n");
