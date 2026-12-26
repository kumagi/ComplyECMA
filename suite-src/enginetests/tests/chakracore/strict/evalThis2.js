/*---
description: chakracore strict/evalThis2.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

var globalObject = this;
function f1() {
   WScript.Echo(eval("\"use strict\";\ntypeof this"));
}

function f2() {
    WScript.Echo(eval("\"use strict\";\n this") === globalObject);
}
f1();
f2();

;__ce.end("object\ntrue\n");
