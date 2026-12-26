/*---
description: chakracore fieldopts/objptrcopyprop_typescript.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
__ce.wantPass = true;
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

function foo(obj, obj2)
{
    if (obj.x == 10)
    {
	obj = obj2;

	if (obj.x == 20)
	{
	    return;
	}
    }

    return obj.x;
}


function test()
{
    var o1 = new Object();
    var o2 = new Object();

    o1.x = 10;
    o2.x = 30;

    for (var i = 0; i < 1000; i++)
    {
        var result = foo(o1,o2);
        if (result != 30)
        {
            WScript.Echo("FAILED\n");
            return;
        }
    }

    WScript.Echo("Passed");
}

test();

;__ce.end(undefined);
