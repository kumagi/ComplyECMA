/*---
description: chakracore Basics/scan.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

function write(args)
{
  WScript.Echo(args);
}
var result;
try 
{
     result = (String.fromCharCode(11) == '\v');
} catch (ex) 
{
        result = "Exception";
}
write(result);

try
{
eval("var v\u0061r = false;")
}
catch(ex)
{
  WScript.Echo(ex.message);
}

;__ce.end("true\nThe use of a keyword for an identifier is invalid\n");
