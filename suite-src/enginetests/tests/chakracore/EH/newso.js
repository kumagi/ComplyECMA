/*---
description: chakracore EH/newso.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

function foo()
{
  new foo();
}
try
{
  foo();
}catch(e)
{
  WScript.Echo(e);
}
;__ce.end("Error: Out of stack space\n");
