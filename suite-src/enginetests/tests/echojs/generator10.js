/*---
description: echojs generator10.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: esm
// "yield *, arrays" from kangax

var iterator = (function* generator() {
    yield* [5, 6];
})();
var item = iterator.next();
var passed = item.value === 5 && item.done === false;
item = iterator.next();
passed &= item.value === 6 && item.done === false;
item = iterator.next();
passed &= item.value === undefined && item.done === true;
console.log(passed);

;__ce.end("1\n");
