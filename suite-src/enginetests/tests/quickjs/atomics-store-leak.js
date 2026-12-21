/*---
description: qjs atomics-store-leak.js
info: source=quickjs-ng license=MIT rev=39a6f2e
includes: [host.js, quickjs.js]
flags: [noStrict]
---*/
/*---
features: [skip-if-tcc]
---*/

const big = 0x123456789abcn;

// Detached buffer.
{
    const ab = new ArrayBuffer(8);
    const ta = new BigInt64Array(ab);
    const evil = { valueOf() { ab.transfer(); return big; } };
    let err;
    try {
        Atomics.store(ta, 0, evil);
    } catch (e) {
        err = e;
    }
    assert(err instanceof RangeError, true);
}

// Shrunk resizable buffer.
{
    const ab = new ArrayBuffer(8, { maxByteLength: 16 });
    const ta = new BigUint64Array(ab);
    const evil = { valueOf() { ab.resize(0); return big; } };
    let err;
    try {
        Atomics.store(ta, 0, evil);
    } catch (e) {
        err = e;
    }
    assert(err instanceof RangeError, true);
}


;__ce.end(undefined);
