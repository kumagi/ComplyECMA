/*---
description: chakracore es5/es5array_replaceprotoobj.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------


function test(o)
{
    o[0] = 1;
}
var obj = {}
function Ctor() { this[1] = 2; };
Object.defineProperty(obj, "0", { value: 0, writable: false });
var o = new Ctor();
o.__proto__ = obj;
test(o);
WScript.Echo(o[0]);
var o = new Ctor();
o.__proto__ = obj;
test(o);
WScript.Echo(o[0]);

;__ce.end("0\n0\n");
