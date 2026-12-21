/*---
description: duk bi-symbol/test-bi-symbol-wellknown.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js, duktape-util-symbol.js]
flags: [noStrict]
---*/
/*
 *  Well-known symbols.
 */

/*@include util-symbol.js@*/

/*===
Symbol(Symbol.toPrimitive)
undefined
false
===*/

function wellKnownSymbolTest() {
    var s;

    // Well-known symbols are (unless otherwise mentioned) shared across all
    // code realms, but they're still not global symbols.

    s = Symbol.toPrimitive;  // @@toPrimitive
    print(String(s));
    print(Symbol.keyFor(s));  // -> undefined, not global
    print(s == Symbol.for('Symbol.toPrimitive'));
}

wellKnownSymbolTest();


;__ce.end("Symbol(Symbol.toPrimitive)\nundefined\nfalse\n");
