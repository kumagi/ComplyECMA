/*---
description: chakracore EH/alignment.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
__ce.wantPass = true;
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------



function f()
{
}

f();

try
{
    f();
    throw 1;
}
catch (e)
{
    f();
}
finally
{
    f();
}

f();



;__ce.end(undefined);
