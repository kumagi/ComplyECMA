/*---
description: go-quickjs TestTypedArrayFillRepeatedBytes
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var words = new Uint32Array(15), view = new Uint32Array(words.buffer, 4, 13)
        view.fill(0x12345678, 1, -1)
        checkEval(Array.from(words).join() === [0,0,...Array(11).fill(0x12345678),0,0].join(), "true");
});

testCase(1, function () {
var a = new Float64Array(11).fill(-0)
        checkEval(Array.from(a).every(x => Object.is(x,-0)), "true");
});

testCase(2, function () {
var n = 0, a = new BigInt64Array(9)
        a.fill({valueOf() { n++; return (1n << 64n) + 17n }})
        checkEval(n + ":" + a.every(x => x === 17n), "1:true");
});

;__ce.end(undefined);
