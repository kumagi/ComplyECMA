/*---
description: sm ecma_6/TypedArray/constructor-non-detached.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-ecma_6-shell.js, sm-ecma_6-TypedArray-shell.js, sm-shell.js]
flags: [noStrict]
---*/
// |reftest| skip-if(!xulRuntime.shell)

const constructors = [
    Int8Array,
    Uint8Array,
    Uint8ClampedArray,
    Int16Array,
    Uint16Array,
    Int32Array,
    Uint32Array,
    Float32Array,
    Float64Array
];

for (var constructor of constructors) {
    for (var neuterType of ["change-data", "same-data"]) {
        var buf = new constructor();
        neuter(buf.buffer, neuterType);
        assertThrowsInstanceOf(()=> new constructor(buf), TypeError);

        var buffer = new ArrayBuffer();
        neuter(buffer, neuterType);
        assertThrowsInstanceOf(()=> new constructor(buffer), TypeError);
    }
}


if (typeof reportCompare === "function")
    reportCompare(true, true);

;__ce.end(undefined);
