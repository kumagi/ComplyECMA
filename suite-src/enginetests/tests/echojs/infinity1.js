/*---
description: echojs infinity1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
console.log(Infinity);
console.log(-Infinity);
console.log("isFinite() = " + isFinite());
console.log('isFinite("1") = ' + isFinite("1"));
console.log("isFinite(true) = " + isFinite(true));
console.log("isFinite([]) = " + isFinite([]));
console.log("isFinite([1]) = " + isFinite([1]));
console.log("isFinite([[1]]) = " + isFinite([[1]]));
console.log("isFinite([1,2]) = " + isFinite([1, 2]));
console.log("isFinite([Infinity]) = " + isFinite([Infinity]));
console.log("isFinite({}) = " + isFinite({}));
console.log("isFinite(5) = " + isFinite(5));
console.log("isFinite(NaN) = " + isFinite(NaN));
console.log("isFinite(Infinity) = " + isFinite(Infinity));
console.log("isFinite(1, Infinity) = " + isFinite(1, Infinity));
console.log("isFinite(Infinity, 1) = " + isFinite(Infinity, 1));

;__ce.end("Infinity\n-Infinity\nisFinite() = false\nisFinite(\"1\") = true\nisFinite(true) = true\nisFinite([]) = true\nisFinite([1]) = true\nisFinite([[1]]) = true\nisFinite([1,2]) = false\nisFinite([Infinity]) = false\nisFinite({}) = false\nisFinite(5) = true\nisFinite(NaN) = false\nisFinite(Infinity) = false\nisFinite(1, Infinity) = true\nisFinite(Infinity, 1) = false\n");
