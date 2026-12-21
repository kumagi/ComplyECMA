/*---
description: duk dev/test-dev-native-accessor-func.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  Native functions can act as setters and getters.
 */

/*===
val is a number
===*/

function test() {
    var obj = {};
    Object.defineProperty(obj, 'prop', {
        get: Math.random,
        set: function() { throw Error('setter'); }
    });

    var val = obj.prop;
    if (typeof val === 'number') {
        print('val is a number');
    } else {
        print('val is not a number');
    }
}

test();


;__ce.end("val is a number\n");
