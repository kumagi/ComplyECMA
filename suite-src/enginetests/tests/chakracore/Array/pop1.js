/*---
description: chakracore Array/pop1.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

function write(v) { WScript.Echo(v); }

var n = 5;

function InitObject(obj) {
    for (var i=0; i<n; i++) {
        obj[i] = i * i + 1;
    }
    obj.length = n;

    return obj;
}

function TestPop(obj) {
    write(">>> Start pop test for object: " + obj);
    for (var i=0; i<n+2; i++) {
        var x = Array.prototype.pop.call(obj);
        write(i + " iteration. Poped:" + x + " obj.length:" + obj.length);
    }
    write("<<< Stop pop test for object: " + obj);
}

var testList = new Array(new Array() , new Object());
for (var i=0;i<testList.length;i++) {
    TestPop(InitObject(testList[i]));
}
;__ce.end(">>> Start pop test for object: 1,2,5,10,17\n0 iteration. Poped:17 obj.length:4\n1 iteration. Poped:10 obj.length:3\n2 iteration. Poped:5 obj.length:2\n3 iteration. Poped:2 obj.length:1\n4 iteration. Poped:1 obj.length:0\n5 iteration. Poped:undefined obj.length:0\n6 iteration. Poped:undefined obj.length:0\n<<< Stop pop test for object: \n>>> Start pop test for object: [object Object]\n0 iteration. Poped:17 obj.length:4\n1 iteration. Poped:10 obj.length:3\n2 iteration. Poped:5 obj.length:2\n3 iteration. Poped:2 obj.length:1\n4 iteration. Poped:1 obj.length:0\n5 iteration. Poped:undefined obj.length:0\n6 iteration. Poped:undefined obj.length:0\n<<< Stop pop test for object: [object Object]\n");
