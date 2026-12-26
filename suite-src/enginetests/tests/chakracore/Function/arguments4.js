/*---
description: chakracore Function/arguments4.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
__ce.wantPass = true;
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

function foo(x, x)
{
   return x == 2;
}

if (foo(1,2))
    WScript.Echo("Passed\n");
else
    WScript.Echo("FAILED\n");

;__ce.end(undefined);
