/*---
description: chakracore Strings/concatmulti_loop.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------


function test()
{
    var s = "1";
    for (var i = 0; i < 2; i++)
    {
        if (i == 0)
        {
            s = "1000000" + s + "1";
        }
        else 
        {
            s -= 1;
        }
    }
    WScript.Echo(s);
}
    test();
    test();

;__ce.end("100000010\n100000010\n");
