/*---
description: chakracore es6/generator-strict-error.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------


try
{
    eval("function test() { function * arguments() { \"use strict\"; } }; test();");
}
catch (e)
{
    WScript.Echo(e);
}


;__ce.end("SyntaxError: Invalid usage of 'arguments' in strict mode\n");
