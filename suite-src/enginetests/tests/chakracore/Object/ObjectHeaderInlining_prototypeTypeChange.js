/*---
description: chakracore Object/ObjectHeaderInlining_prototypeTypeChange.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

function TwoProperty(arg0, arg1) {
    this.prop2 = arg1;
    this.prop1 = arg0;
}

var obj = new TwoProperty(1, 2);

var protoObj = Object.create(obj);

WScript.Echo(protoObj.prop1);
WScript.Echo(protoObj.prop2);

obj.prop3 = 10;

WScript.Echo(protoObj.prop1);
WScript.Echo(protoObj.prop2);
WScript.Echo(protoObj.prop3);

;__ce.end("1\n2\n1\n2\n10\n");
