/*---
description: chakracore Bugs/bug10191241.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
__ce.wantPass = true;
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

var value = 10;
function f1(arguments)
{
    if (arguments === value) {
        print("PASSED");
    } else {
        print("FAILED : " + arguments);
    }
}
f1(value);
;__ce.end(undefined);
