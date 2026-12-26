/*---
description: chakracore es5/settersArguments.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

WScript.Echo("Setter has 0 arguments:");
try {
    eval("var o={set foo(){;}};");
} 
catch(e)
{
    WScript.Echo(e.message);
}
WScript.Echo("Setter has 1 argument:");
try {
    eval("var o={set foo(x){;}};");
} 
catch(e)
{
    WScript.Echo(e.message);
}
WScript.Echo("Setter has 2 arguments:");
try {
    eval("var o={set foo(x,y){;}};");
} 
catch(e)
{
    WScript.Echo(e.message);
}
;__ce.end("Setter has 0 arguments:\nSetter functions must have exactly one parameter\nSetter has 1 argument:\nSetter has 2 arguments:\nSetter functions must have exactly one parameter\n");
