/*---
description: echojs toStringTag1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: none

// wrap in an iife so we get an arguments object
(function () {
    console.log(Object.getPrototypeOf(arguments)[Symbol.toStringTag]);
    console.log(Array.prototype[Symbol.toStringTag]);
    console.log(Boolean.prototype[Symbol.toStringTag]);
    console.log(Date.prototype[Symbol.toStringTag]);
    console.log(Error.prototype[Symbol.toStringTag]);
    console.log(Function.prototype[Symbol.toStringTag]);
    console.log(Map.prototype[Symbol.toStringTag]);
    console.log(Number.prototype[Symbol.toStringTag]);
    console.log(Object.prototype[Symbol.toStringTag]);
    console.log(Proxy.prototype[Symbol.toStringTag]);
    console.log(RegExp.prototype[Symbol.toStringTag]);
    console.log(Set.prototype[Symbol.toStringTag]);
    console.log(Symbol.prototype[Symbol.toStringTag]);

    console.log(JSON[Symbol.toStringTag]);
    console.log(Math[Symbol.toStringTag]);

    console.log(new Int8Array()[Symbol.toStringTag]);
    console.log(new Int16Array()[Symbol.toStringTag]);
    console.log(new Int32Array()[Symbol.toStringTag]);
    console.log(new Uint8Array()[Symbol.toStringTag]);
    console.log(new Uint16Array()[Symbol.toStringTag]);
    console.log(new Uint32Array()[Symbol.toStringTag]);
    console.log(new Float32Array()[Symbol.toStringTag]);
    console.log(new Float64Array()[Symbol.toStringTag]);

    console.log(ArrayBuffer.prototype[Symbol.toStringTag]);
    console.log(DataView.prototype[Symbol.toStringTag]);
})();

;__ce.end("undefined\nundefined\nBoolean\nundefined\nundefined\nundefined\nMap\nundefined\nundefined\nundefined\nundefined\nSet\nSymbol\nJSON\nMath\nInt8Array\nInt16Array\nInt32Array\nUint8Array\nUint16Array\nUint32Array\nFloat32Array\nFloat64Array\nArrayBuffer\nDataView\n");
