/*---
description: chakracore Closures/cachedscope_2.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
__ce.wantPass = true;
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

function f() {
    var x = { y: 0 };
    g.escape();
    function g() {
        return eval('x.y');
    }
}

var foo;
Function.prototype.escape = function () { foo = this; }

f();
if (foo() === 0) {
    WScript.Echo('pass');
}

;__ce.end(undefined);
