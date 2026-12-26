/*---
description: chakracore ControlFlow/WhileLoop2.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

var x = 100;

function f()
{
    x--;
    return x;
}

for(var i = 0; i < 10; ++i)
{
    var a = i;

    while(f() > 0 && a > 5)
    {
        WScript.Echo("f: " + x);
        --a;
    }
}

;__ce.end("f: 93\nf: 91\nf: 90\nf: 88\nf: 87\nf: 86\nf: 84\nf: 83\nf: 82\nf: 81\n");
