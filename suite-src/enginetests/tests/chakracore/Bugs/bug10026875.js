/*---
description: chakracore Bugs/bug10026875.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

function test0() {
  WScript.Echo(28510759.1 >> 49 << 49)
}
test0();
test0();

;__ce.end("28442624\n28442624\n");
