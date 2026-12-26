/*---
description: chakracore Array/array_apply.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

var arr=new Array(1,2,3,4,5,6);
WScript.Echo(arr);
var newarr = Array.apply(this, arr);
WScript.Echo(newarr);
;__ce.end("1,2,3,4,5,6\n1,2,3,4,5,6\n");
