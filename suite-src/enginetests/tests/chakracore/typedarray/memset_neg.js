/*---
description: chakracore typedarray/memset_neg.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
__ce.wantPass = true;
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

function foo() {
  var a = new Int8Array(500);
  for(var i = 500; i < 1000; ++i) {
    a[i] = 0;
  }
}

foo();
foo();
WScript.Echo("PASSED");
;__ce.end(undefined);
