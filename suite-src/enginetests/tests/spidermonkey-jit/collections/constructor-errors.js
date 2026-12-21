/*---
description: jit collections/constructor-errors.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-ecma_6-shell.js, sm-lib-asserts.js, sm-shell.js]
flags: [noStrict]
---*/
// The Set constructor throws TypeError when passed a non-iterable argument.

load(libdir + "asserts.js");

function argsobj() { return arguments; }

var misc = [
    {}, {x: 1}, Math, isNaN,
    Object.create(null),
    argsobj(0, 1, 2),
    true, 0, 3.1416,
    new Boolean(true), new Number(0),
    {iterator: function () { return undefined; }},
    {iterator: function () { return null; }},
    {iterator: function () { return true; }},
    {iterator: function () { return 17; }},
];

for (var v of misc) {
    assertThrowsInstanceOf(function () { new Set(v); }, TypeError);
    assertThrowsInstanceOf(function () { new Map(v); }, TypeError);
}
;__ce.end(undefined);
