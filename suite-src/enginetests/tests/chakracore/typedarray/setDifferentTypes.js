/*---
description: chakracore typedarray/setDifferentTypes.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

var arr = new Int8Array([-256,255,0,-0,NaN,null,undefined,-1,256,-128,-127,127,128]);
var dst1 = new Uint8ClampedArray(arr.length);
var dst2 = new Uint8Array(arr.length);
var arr2 = new Uint8Array([-256,255,0,-0,NaN,null,undefined,-1,256,-128,-127,127,128]);
var dst3 = new Int8Array(arr2.length);
var dst4 = new Int32Array(arr2.length);

dst1.set(arr);
dst2.set(arr);
dst3.set(arr);
dst4.set(arr);
for (i = 0; i < dst1.length; i++) {
    WScript.Echo("dst1[" + i + "] = " + dst1[i]);
}
for (i = 0; i < dst2.length; i++) {
    WScript.Echo("dst2[" + i + "] = " + dst2[i]);
}
for (i = 0; i < dst3.length; i++) {
    WScript.Echo("dst3[" + i + "] = " + dst3[i]);
}
for (i = 0; i < dst4.length; i++) {
    WScript.Echo("dst4[" + i + "] = " + dst4[i]);
}
;__ce.end("dst1[0] = 0\ndst1[1] = 0\ndst1[2] = 0\ndst1[3] = 0\ndst1[4] = 0\ndst1[5] = 0\ndst1[6] = 0\ndst1[7] = 0\ndst1[8] = 0\ndst1[9] = 0\ndst1[10] = 0\ndst1[11] = 127\ndst1[12] = 0\ndst2[0] = 0\ndst2[1] = 255\ndst2[2] = 0\ndst2[3] = 0\ndst2[4] = 0\ndst2[5] = 0\ndst2[6] = 0\ndst2[7] = 255\ndst2[8] = 0\ndst2[9] = 128\ndst2[10] = 129\ndst2[11] = 127\ndst2[12] = 128\ndst3[0] = 0\ndst3[1] = -1\ndst3[2] = 0\ndst3[3] = 0\ndst3[4] = 0\ndst3[5] = 0\ndst3[6] = 0\ndst3[7] = -1\ndst3[8] = 0\ndst3[9] = -128\ndst3[10] = -127\ndst3[11] = 127\ndst3[12] = -128\ndst4[0] = 0\ndst4[1] = -1\ndst4[2] = 0\ndst4[3] = 0\ndst4[4] = 0\ndst4[5] = 0\ndst4[6] = 0\ndst4[7] = -1\ndst4[8] = 0\ndst4[9] = -128\ndst4[10] = -127\ndst4[11] = 127\ndst4[12] = -128\n");
