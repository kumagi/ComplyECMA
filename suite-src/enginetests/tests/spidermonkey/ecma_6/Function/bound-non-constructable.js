/*---
description: sm ecma_6/Function/bound-non-constructable.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-ecma_6-shell.js, sm-shell.js]
flags: [noStrict]
---*/
var objects = [
    Math.sin.bind(null),
    new Proxy(Math.sin.bind(null), {}),
    Function.prototype.bind.call(new Proxy(Math.sin, {}))
]

for (var obj of objects) {
    // Target is not constructable, so a new array should be created internally.
    assertDeepEq(Array.from.call(obj, [1, 2, 3]), [1, 2, 3]);
    assertDeepEq(Array.of.call(obj, 1, 2, 3), [1, 2, 3]);

    // Make sure they are callable, but not constructable.
    obj();
    assertThrowsInstanceOf(() => new obj, TypeError);
}

reportCompare(0, 0, 'ok');

;__ce.end(undefined);
