/*---
description: chakracore fieldopts/fieldcopyprop_nonwritable.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

for (var b in [1]) { NaN+=b; }
WScript.Echo(NaN);

var x = 4;
Object.defineProperty(this, "x", { writable: false });
x = 3;
WScript.Echo(x);

;__ce.end("NaN\n4\n");
