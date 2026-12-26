/*---
description: chakracore Optimizer/FixTypeAfterHoisting.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
__ce.wantPass = true;
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

function test0(a)
{
    for (var i = a.length; i--; )
    {
        c = a[i];
        b =a.slice(i);
    }
}

var arr = [0,1,2,3];

test0(arr);
test0(0);

print('pass');


;__ce.end(undefined);
