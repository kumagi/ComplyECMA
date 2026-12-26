/*---
description: jint ArrayAppendLaneTests::NonExtensibleAndNonWritableLengthStillThrowInStrictMode
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    'use strict';
    var r = [];
    var sealedArr = [1];
    Object.preventExtensions(sealedArr);
    try { sealedArr[1] = 2; r.push('no-throw'); } catch (e) { r.push(e instanceof TypeError); }
    var fixedLen = [1];
    Object.defineProperty(fixedLen, 'length', { writable: false });
    try { fixedLen[1] = 2; r.push('no-throw'); } catch (e) { r.push(e instanceof TypeError); }
    var frozen = Object.freeze([]);
    try { frozen[0] = 1; r.push('no-throw'); } catch (e) { r.push(e instanceof TypeError); }
    return r.join(',') + '|' + sealedArr.length + '|' + fixedLen.length + '|' + frozen.length;
})(), "true,true,true|1|1|0");

;__ce.end(undefined);
