/*---
description: chakracore LetConst/c.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

const x = 10, y = 20;
let a = 1, b;
WScript.Echo(x);
WScript.Echo(y);
WScript.Echo(a);
WScript.Echo(b);
;__ce.end("10\n20\n1\nundefined\n");
