/*---
description: chakracore typedarray/pixelArrayRounding.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

function test0() {
    var ui8 = new Uint8Array(256);
    var cpa8 = ui8;
    var g = 0;
    var h = 0.5;
    var i = 0;
    var total = 0;
    while (g < 10) {
        // Make sure we round ties the same way between the interpreter and the JIT-ed code.
        cpa8[i] = g + h;
        WScript.Echo("cpa8[" + i + "] = " + cpa8[i++]);
        g++;
    }
    return total;
};

test0();

test0();

;__ce.end("cpa8[0] = 0\ncpa8[1] = 1\ncpa8[2] = 2\ncpa8[3] = 3\ncpa8[4] = 4\ncpa8[5] = 5\ncpa8[6] = 6\ncpa8[7] = 7\ncpa8[8] = 8\ncpa8[9] = 9\ncpa8[0] = 0\ncpa8[1] = 1\ncpa8[2] = 2\ncpa8[3] = 3\ncpa8[4] = 4\ncpa8[5] = 5\ncpa8[6] = 6\ncpa8[7] = 7\ncpa8[8] = 8\ncpa8[9] = 9\n");
