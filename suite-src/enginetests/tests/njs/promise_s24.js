/*---
description: njs promise_s24.js
info: source=njs license=BSD-2-Clause rev=
includes: [t262-assert.js]
flags: [noStrict]
---*/

let checkPoint = '';

Promise.reject.call(function(executor) {
    checkPoint += 'a';
    executor();

    checkPoint += 'b';
    executor(function() {}, function() {});

    checkPoint += 'c';
}, {});

assert.sameValue(checkPoint, 'abc');
