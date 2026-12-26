/*---
description: chakracore Strings/fromCharCode.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

function test(arg) {
    var x =  String.fromCharCode(arg).charCodeAt();
    WScript.Echo(x);
}

test(0);
var charCode = 0xFFFC;

for(var i = 0; i < 10; i++){
    test(charCode);
    charCode++;
}

;__ce.end("0\n65532\n65533\n65534\n65535\n0\n1\n2\n3\n4\n5\n");
