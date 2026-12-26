/*---
description: chakracore LetConst/f.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

function Dump() {
    const x = 5;
    if (true) {
        WScript.Echo(x);
    }
}
Dump();

;__ce.end("5\n");
