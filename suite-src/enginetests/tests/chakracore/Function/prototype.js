/*---
description: chakracore Function/prototype.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

function echo(msg) {
    WScript.Echo(msg);
}

function guarded_call(func) {
    try {
        func();
    } catch (e) {
        echo(e.name + ": " + e.message);
    }
}

echo(typeof Function.prototype);
echo(Function.prototype);

echo(Function.prototype());
echo(Function.prototype("return 123;"));
echo(Function.prototype(123, "foo", null));

guarded_call(function () {
    var o = new Function.prototype();
    echo("Fail: " + o);
});

guarded_call(function () {
    var o = ({}) instanceof Function.prototype;
    echo("Fail: " + o);
});

;__ce.end("function\nfunction() {\n    [native code]\n}\nundefined\nundefined\nundefined\nTypeError: Function is not a constructor\nTypeError: Function does not have a valid prototype object\n");
