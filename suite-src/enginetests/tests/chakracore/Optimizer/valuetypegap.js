/*---
description: chakracore Optimizer/valuetypegap.js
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
  function leaf() {
  }
  (function (argMath6, argMath7) {
    do {
    }
    while (argMath6 * (argMath7 /= test0));
  }(leaf, leaf));
}

test0();
test0();
test0();
test0();
print("Passed\n");

;__ce.end(undefined);
