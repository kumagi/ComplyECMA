/*---
description: jint ArrayIteratorReceiverTests::ValuesReadsNothingAndTheFirstNextReadsLengthThenTheIndex
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var log = [];
var target = { length: 1, 0: 'a' };
var proxy = new Proxy(target, {
    get: function (t, k) { log.push('get:' + String(k)); return t[k]; },
    getOwnPropertyDescriptor: function (t, k) {
        log.push('gopd:' + String(k));
        return Object.getOwnPropertyDescriptor(t, k);
    }
});

var iterator = Array.prototype.values.call(proxy);
var atConstruction = log.join(',');
var first = iterator.next();

checkEval('[' + atConstruction + '] [' + log.join(',') + '] ' + first.value, "[] [get:length,get:0] a");

;__ce.end(undefined);
