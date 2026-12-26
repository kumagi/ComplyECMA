/*---
description: chakracore Object/newobj.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

OldObject = Object;
Object = function()
{
    this.hello = "yay";
}

var o = new Object();
WScript.Echo(o.hello);

var o2 = { hello2 : "yay2" }

WScript.Echo(o2.hello);
WScript.Echo(o2.hello2);

;__ce.end("yay\nundefined\nyay2\n");
