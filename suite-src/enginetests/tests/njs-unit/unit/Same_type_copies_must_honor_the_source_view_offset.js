/*---
description: njs unit::Same_type_copies_must_honor_the_source_view_offset
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("TypeError", function () {
Uint8Array.prototype.sort.call(1)
});
});

testCase(1, function () {
checkEval((new Float32Array([255,255,NaN,3,NaN,Infinity,3,-Infinity,0,-0,2,1,-5])).slice(2).sort(), "-Infinity,-5,0,0,1,2,3,3,Infinity,NaN,NaN");
});

testCase(2, function () {
checkEval((new Float64Array([255,255,NaN,3,NaN,Infinity,3,-Infinity,0,-0,2,1,-5])).slice(2).sort(), "-Infinity,-5,0,0,1,2,3,3,Infinity,NaN,NaN");
});

testCase(3, function () {
checkEval((new DataView(new ArrayBuffer(3))), "[object DataView]");
});

testCase(4, function () {
var x = new ArrayBuffer(3); checkEval([typeof x, typeof new DataView(x)], "object,object");
});

testCase(5, function () {
checkEval((new DataView(new ArrayBuffer(3))).buffer, "[object ArrayBuffer]");
});

testCase(6, function () {
checkEval((new DataView(new ArrayBuffer(3))).byteLength, "3");
});

testCase(7, function () {
checkEval((new DataView(new ArrayBuffer(3), 1)).byteLength, "2");
});

testCase(8, function () {
checkEval((new DataView(new ArrayBuffer(3), 3)).byteLength, "0");
});

testCase(9, function () {
checkEval((new DataView(new ArrayBuffer(3), 1)).byteOffset, "1");
});

testCase(10, function () {
checkEval((new DataView(new ArrayBuffer(3), 1, 1)).byteLength, "1");
});

testCase(11, function () {
checkThrows("RangeError", function () {
(new DataView(new ArrayBuffer(3), 4))
});
});

testCase(12, function () {
checkThrows("RangeError", function () {
(new DataView(new ArrayBuffer(3), 1,3))
});
});

testCase(13, function () {
var u8 = new Uint8Array([255, 129, 130, 131, 4, 5, 6, 7, 8, 9, 255]); var dv = new DataView(u8.buffer, 1); checkEval(['getUint8', 'getInt8', 'getUint16', 'getInt16', 'getUint32', 'getInt32', 'getFloat32','getFloat64'].map(fn => [dv[fn](0), dv[fn](0,1), dv[fn](1), dv[fn](1,1)]), "129,129,130,130,-127,-127,-126,-126,33154,33409,33411,33666,-32382,-32127,-32125,-31870,2172814084,75727489,2189624325,84181890,-2122153212,75727489,-2105342971,84181890,-4.794245620412925e-38,3.091780090135418e-36,-1.9251027092506622e-37,6.230764342760857e-36,-2.159546358334202e-301,5.447603729090798e-270,-1.4538065947240603e-296,3.72581468952343e-265");
});

testCase(14, function () {
var u8 = new Uint8Array(10);var dv = new DataView(u8.buffer, 1);var u8view = new Uint8Array(u8.buffer, 1);function run(test) {     var fn = test[0];     var val = test[1];     var size = parseInt(fn.match(/\d+/)) / 8;          return  [[0], [0,1],[1], [1,1]].map(args => {           var offset = args[0];           var le = args[1];           u8.fill(0);            dv[fn].apply(dv, [offset, val, le]);           return `[${u8view.subarray(0, offset + size)}]`;     })};checkEval([ ['setUint8',    129], ['setInt8',    -127], ['setUint16', 33154], ['setInt16', -32382], ['setUint32', 2172814084], ['setInt32', -2122153212], ['setFloat32', -4.794245620412925e-38], ['setFloat64', -2.159546358334202e-301],].map(t => run(t)), "[129],[129],[0,129],[0,129],[129],[129],[0,129],[0,129],[129,130],[130,129],[0,129,130],[0,130,129],[129,130],[130,129],[0,129,130],[0,130,129],[129,130,131,4],[4,131,130,129],[0,129,130,131,4],[0,4,131,130,129],[129,130,131,4],[4,131,130,129],[0,129,130,131,4],[0,4,131,130,129],[129,130,131,4],[4,131,130,129],[0,129,130,131,4],[0,4,131,130,129],[129,130,131,4,5,6,7,8],[8,7,6,5,4,131,130,129],[0,129,130,131,4,5,6,7,8],[0,8,7,6,5,4,131,130,129]");
});

;__ce.end(undefined);
