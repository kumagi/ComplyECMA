/*---
description: chakracore Array/nativeFloatArray_shift_unshift.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

var a= [1, 2.2, 3.3]
Array.prototype[4] = 10;

function Test()
{
    WScript.Echo(a.shift());
    WScript.Echo(a.unshift(100,101,103));
}

Test();


;__ce.end("1\n5\n");
