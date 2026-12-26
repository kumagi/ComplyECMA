/*---
description: jint BuiltInIteratorReturnTests::AnArrayPatternReadsSymbolIteratorOnceWhenTheChainHasAReturn
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const AIP = Object.getPrototypeOf([].values());
const values = Array.prototype[Symbol.iterator];
const out = [];
let reads = 0, calls = 0;
Object.defineProperty(Array.prototype, Symbol.iterator, { get() { reads++; return values; }, configurable: true });
AIP.return = function () { calls++; return {}; };
try {
    const [a] = [1, 2];
    out.push('binding=' + reads + '/' + calls);
    reads = 0; calls = 0;
    let b; [b] = [1, 2];
    out.push('assignment=' + reads + '/' + calls);
    reads = 0; calls = 0;
    (function ([c]) { })([1, 2]);
    out.push('parameter=' + reads + '/' + calls);
} finally {
    delete AIP.return;
    Object.defineProperty(Array.prototype, Symbol.iterator, { value: values, writable: true, configurable: true });
}
checkEval(out.join(' '), "binding=1/1 assignment=1/1 parameter=1/1");

;__ce.end(undefined);
