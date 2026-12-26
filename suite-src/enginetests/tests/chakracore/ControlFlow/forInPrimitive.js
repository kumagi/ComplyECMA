/*---
description: chakracore ControlFlow/forInPrimitive.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

//
// Test for-in enumerating properties on prototype of primitives
//
var echo = WScript.Echo;

function guard(f) {
    try {
        f();
    } catch (e) {
        echo(e);
    }
}

Object.prototype.object_value = "value on Object.prototype";
Object.defineProperty(
    Object.prototype, "object_getter", {
        get: function () { return "getter on Object.prototype: " + typeof(this) + " " + this; },
        enumerable: true,
        configurable: true
    });

Number.prototype.number_proto = "Value on Number.prototype";
Boolean.prototype.boolean_proto = "Value on Boolean.prototype";
String.prototype.string_proto = "Value on String.prototype";

// Test on special values and primitives
var tests = [
    null,
    undefined,
    Number.NaN,
    0.4,
    -0,
    0,
    1,
    "",
    true,
    false,

    // Special values around Int32/Int31 boundary
    0x80000000,
    0x7FFFFFFF,
    0x40000000,
    0x3FFFFFFF,
    -0x3FFFFFFF,
    -0x40000000,
    -0x40000001,
    -0x80000000,
    -0x80000001,
];

tests.forEach(function (a) {
    echo("---- Test:", a, "----");

    guard(function () {
        echo(a.object_value); // Get from prototype
    });
    guard(function () {
        echo(a.object_getter); // Getter on prototype
    });

    echo();
    for (var p in a) { // Enumerate properties should walk prototype
        echo(" ", p);
    }

    echo();
});

;__ce.end("---- Test: null ----\nTypeError: Unable to get property 'object_value' of undefined or null reference\nTypeError: Unable to get property 'object_getter' of undefined or null reference\n\n\n---- Test: undefined ----\nTypeError: Unable to get property 'object_value' of undefined or null reference\nTypeError: Unable to get property 'object_getter' of undefined or null reference\n\n\n---- Test: NaN ----\nvalue on Object.prototype\ngetter on Object.prototype: object NaN\n\n  number_proto\n  object_value\n  object_getter\n\n---- Test: 0.4 ----\nvalue on Object.prototype\ngetter on Object.prototype: object 0.4\n\n  number_proto\n  object_value\n  object_getter\n\n---- Test: 0 ----\nvalue on Object.prototype\ngetter on Object.prototype: object 0\n\n  number_proto\n  object_value\n  object_getter\n\n---- Test: 0 ----\nvalue on Object.prototype\ngetter on Object.prototype: object 0\n\n  number_proto\n  object_value\n  object_getter\n\n---- Test: 1 ----\nvalue on Object.prototype\ngetter on Object.prototype: object 1\n\n  number_proto\n  object_value\n  object_getter\n\n---- Test:  ----\nvalue on Object.prototype\ngetter on Object.prototype: object \n\n  string_proto\n  object_value\n  object_getter\n\n---- Test: true ----\nvalue on Object.prototype\ngetter on Object.prototype: object true\n\n  boolean_proto\n  object_value\n  object_getter\n\n---- Test: false ----\nvalue on Object.prototype\ngetter on Object.prototype: object false\n\n  boolean_proto\n  object_value\n  object_getter\n\n---- Test: 2147483648 ----\nvalue on Object.prototype\ngetter on Object.prototype: object 2147483648\n\n  number_proto\n  object_value\n  object_getter\n\n---- Test: 2147483647 ----\nvalue on Object.prototype\ngetter on Object.prototype: object 2147483647\n\n  number_proto\n  object_value\n  object_getter\n\n---- Test: 1073741824 ----\nvalue on Object.prototype\ngetter on Object.prototype: object 1073741824\n\n  number_proto\n  object_value\n  object_getter\n\n---- Test: 1073741823 ----\nvalue on Object.prototype\ngetter on Object.prototype: object 1073741823\n\n  number_proto\n  object_value\n  object_getter\n\n---- Test: -1073741823 ----\nvalue on Object.prototype\ngetter on Object.prototype: object -1073741823\n\n  number_proto\n  object_value\n  object_getter\n\n---- Test: -1073741824 ----\nvalue on Object.prototype\ngetter on Object.prototype: object -1073741824\n\n  number_proto\n  object_value\n  object_getter\n\n---- Test: -1073741825 ----\nvalue on Object.prototype\ngetter on Object.prototype: object -1073741825\n\n  number_proto\n  object_value\n  object_getter\n\n---- Test: -2147483648 ----\nvalue on Object.prototype\ngetter on Object.prototype: object -2147483648\n\n  number_proto\n  object_value\n  object_getter\n\n---- Test: -2147483649 ----\nvalue on Object.prototype\ngetter on Object.prototype: object -2147483649\n\n  number_proto\n  object_value\n  object_getter\n\n");
