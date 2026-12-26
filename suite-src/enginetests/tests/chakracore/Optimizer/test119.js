/*---
description: chakracore Optimizer/test119.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

function test0(a) {
    a[0]();
}
var a = new Uint32Array(1);
try {
    test0(a);
}
catch(ex) {
}
try {
    test0(a);
}
catch(ex) {
    WScript.Echo(ex.message);
}

;__ce.end("The value of the property '0' is not a Function object\n");
