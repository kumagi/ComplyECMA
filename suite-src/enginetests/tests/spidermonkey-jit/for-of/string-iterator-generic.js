/*---
description: jit for-of/string-iterator-generic.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-ecma_6-shell.js, sm-lib-asserts.js, sm-lib-iteration.js, sm-lib-string.js, sm-shell.js]
flags: [noStrict]
---*/
// String.prototype.iterator is generic.

load(libdir + "asserts.js");
load(libdir + "iteration.js");
load(libdir + "string.js");

function test(obj) {
    var it = String.prototype[Symbol.iterator].call(obj);
    var s = String(obj);
    for (var i = 0, length = s.length; i < length;) {
        var r = s[i++];
        if (isHighSurrogate(r) && i < length && isLowSurrogate(s[i])) {
            r += s[i++];
        }
        assertIteratorNext(it, r);
    }
    assertIteratorDone(it, undefined);
}

test({toString: () => ""});
test({toString: () => "xyz"});
test({toString: () => "\ud808\udf45"});
test({valueOf: () => ""});
test({valueOf: () => "xyz"});
test({valueOf: () => "\ud808\udf45"});

;__ce.end(undefined);
