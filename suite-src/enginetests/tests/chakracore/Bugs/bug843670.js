/*---
description: chakracore Bugs/bug843670.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
__ce.wantPass = true;
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

function test0() {
  do {
  } while (!''.match());
}
test0();
test0();
test0();
test0();
WScript.Echo("PASSED");

;__ce.end(undefined);
