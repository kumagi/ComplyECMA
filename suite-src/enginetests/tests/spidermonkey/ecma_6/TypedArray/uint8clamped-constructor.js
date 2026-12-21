/*---
description: sm ecma_6/TypedArray/uint8clamped-constructor.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-ecma_6-shell.js, sm-ecma_6-TypedArray-shell.js, sm-shell.js]
flags: [noStrict]
---*/
for (var v of [-300, 255.6, 300, 3.5, -3.9]) {
    var a = new Uint8ClampedArray([v]);
    var b = new Uint8ClampedArray(1);
    b[0] = v;

    assertEq(a[0], b[0]);
}

reportCompare(true, true);

;__ce.end(undefined);
