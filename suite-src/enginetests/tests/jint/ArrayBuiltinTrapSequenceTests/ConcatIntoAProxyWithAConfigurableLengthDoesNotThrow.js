/*---
description: jint ArrayBuiltinTrapSequenceTests::ConcatIntoAProxyWithAConfigurableLengthDoesNotThrow
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function FakeArray(n) { this.length = n; }
var a = [1, 2, 3];
a.constructor = {
    [Symbol.species]: function (n) {
        return new Proxy(new FakeArray(n), {
            set() { return true; },
            defineProperty() { return true; }
        });
    }
};
var b = a.concat();
checkEval(b.constructor === FakeArray, "true");

;__ce.end(undefined);
