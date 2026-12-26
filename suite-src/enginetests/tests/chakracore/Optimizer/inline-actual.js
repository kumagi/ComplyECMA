/*---
description: chakracore Optimizer/inline-actual.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
__ce.wantPass = true;
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------


function f(a)
{
    return a;
}

if (f(1,2,3,4,5,6,7,8,9,10,11,12,13,14) == f(1,2,3,4,5,6,7,8,9,10,11,12,13,14,15))
{
    WScript.Echo("PASS");
}


;__ce.end(undefined);
