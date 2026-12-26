/*---
description: chakracore typedarray/typeofDetached.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
__ce.wantPass = true;
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

const obj = {};
const f32 = new Float32Array();
function foo() {
  return typeof f32[obj.missingprop & 1];
}
ArrayBuffer.detach(f32.buffer);
for (let i = 0; i < 1000; ++i) {
  foo();
}
foo();
console.log("pass");

;__ce.end(undefined);
