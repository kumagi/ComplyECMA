/*---
description: jit collections/Array-of-ordering.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-ecma_6-shell.js, sm-lib-asserts.js, sm-shell.js]
flags: [noStrict]
---*/
// Order of Array.of operations.

load(libdir + "asserts.js");

var log;

var dstdata = [];
var dst = new Proxy(dstdata, {
    defineProperty: function (t, name, desc) {
        log.push(["def", name, desc.value]);
        return true;
    },
    set: function (t, name, value) {
        log.push(["set", name, value]);
        return true;
    }
});

function Troop() {
    return dst;
}
Troop.of = Array.of;

log = [];
assertEq(Troop.of("monkeys", "baboons", "kangaroos"), dst);
assertDeepEq(log, [
    ["def", "0", "monkeys"],
    ["def", "1", "baboons"],
    ["def", "2", "kangaroos"],
    ["set", "length", 3]
]);


;__ce.end(undefined);
