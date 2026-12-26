/*---
description: chakracore Object/multivardecl.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------




var x = 4;

Object.defineProperty(this, "x", { writable: false });

x = 3;
WScript.Echo(x);
var x = 5;
WScript.Echo(x);

;__ce.end("4\n4\n");
