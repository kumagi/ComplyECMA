/*---
description: jint Uint8ArrayBase64Tests::EncodesALengthTrackingViewUpToTheEndOfItsBuffer
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var buffer = new ArrayBuffer(4, { maxByteLength: 8 });
new Uint8Array(buffer).set([1, 2, 3, 4]);
var view = new Uint8Array(buffer, 2);
var fixed = new Uint8Array(buffer, 1, 2);
function encoded() {
    return [view, fixed].map(v => { try { return v.toHex() + ' ' + v.toBase64(); } catch (e) { return e.name; } }).join();
}
;
checkEval(encoded(), "0304 AwQ=,0203 AgM=");
buffer.resize(6); new Uint8Array(buffer).set([5, 6], 4); checkEval(encoded(), "03040506 AwQFBg==,0203 AgM=");
buffer.resize(2); checkEval(encoded(), " ,TypeError");
buffer.resize(1); checkEval(encoded(), "TypeError,TypeError");

;__ce.end(undefined);
