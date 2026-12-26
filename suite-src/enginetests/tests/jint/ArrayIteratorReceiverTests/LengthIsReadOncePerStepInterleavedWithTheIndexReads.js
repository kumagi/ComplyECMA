/*---
description: jint ArrayIteratorReceiverTests::LengthIsReadOncePerStepInterleavedWithTheIndexReads
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var received = [];
var receiver = {
    get length() {
        received.push('length getter');
        return { valueOf: function () { received.push('length valueOf'); return 3; } };
    },
    get 0() { received.push('0 getter'); return 'a'; },
    get 1() { received.push('1 getter'); return 'b'; },
    get 2() { received.push('2 getter'); return 'c'; }
};

var iterator = Array.prototype.values.call(receiver);
received.push('|values returned|');
iterator.next();
iterator.next();
checkEval(received.join(','), "|values returned|,length getter,length valueOf,0 getter,length getter,length valueOf,1 getter");

;__ce.end(undefined);
