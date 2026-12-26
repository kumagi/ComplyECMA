/*---
description: chakracore Optimizer/deadstore_oneblockloop.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

function test(num) {
    var str = "";
    do
    {
        str += "0";
    } while (str.length < num);
    return str;
}

WScript.Echo(test(4));


;__ce.end("0000\n");
