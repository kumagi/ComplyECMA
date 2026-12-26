/*---
description: chakracore typedarray/allocation.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
__ce.wantPass = true;
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

for (i = 0; i < 1000; i++) {
  var a = new ArrayBuffer(10000000);
  for (j = 0; j < 20; j++)   {
     var b = new Object();
  }
}
WScript.Echo("pass");
;__ce.end(undefined);
