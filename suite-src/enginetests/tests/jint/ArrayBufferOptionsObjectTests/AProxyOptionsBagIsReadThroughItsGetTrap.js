/*---
description: jint ArrayBufferOptionsObjectTests::AProxyOptionsBagIsReadThroughItsGetTrap
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var log = [];
var opts = new Proxy({ maxByteLength: 64 }, {
  get(t, k, r) { log.push("get " + String(k)); return Reflect.get(t, k, r); }
});
var ab = new ArrayBuffer(8, opts);
var abLog = JSON.stringify(log);
log = [];
var sab = new SharedArrayBuffer(8, opts);
;
checkEval(abLog, "[\"get maxByteLength\"]");
checkEval(ab.resizable, "true");
checkEval(ab.maxByteLength, "64");
checkEval(JSON.stringify(log), "[\"get maxByteLength\"]");
checkEval(sab.growable, "true");
checkEval(sab.maxByteLength, "64");

;__ce.end(undefined);
