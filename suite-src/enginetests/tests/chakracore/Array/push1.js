/*---
description: chakracore Array/push1.js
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

function TestPush(obj) {
    write(">>> Start push test for object: " + obj);

    var ret;
    ret = Array.prototype.push.call(obj);
    write("Returned:" + ret + " obj.length:" + obj.length);

    ret = Array.prototype.push.call(obj, "");
    write("Returned:" + ret + " obj.length:" + obj.length);

    ret = Array.prototype.push.call(obj, undefined);
    write("Returned:" + ret + " obj.length:" + obj.length);

    ret = Array.prototype.push.call(obj, 100);
    write("Returned:" + ret + " obj.length:" + obj.length);

    ret = Array.prototype.push.call(obj, 1, 2);
    write("Returned:" + ret + " obj.length:" + obj.length);

    ret = Array.prototype.push.call(obj, 1, 2, 3, 4, 5);
    write("Returned:" + ret + " obj.length:" + obj.length);

    write("<<< Stop push test for object: " + obj);
}

var testList = new Array(new Array() , new Object());
for (var i=0;i<testList.length;i++) {
    TestPush(InitObject(testList[i]));
}

TestPush({}); // behavior varies by version

function bar()
{
    var n = Number();
    Number.prototype.push = Array.prototype.push;
    n.push(1);
}
bar();

;__ce.end(">>> Start push test for object: 1,2,5,10,17\nReturned:5 obj.length:5\nReturned:6 obj.length:6\nReturned:7 obj.length:7\nReturned:8 obj.length:8\nReturned:10 obj.length:10\nReturned:15 obj.length:15\n<<< Stop push test for object: 1,2,5,10,17,,,100,1,2,1,2,3,4,5\n>>> Start push test for object: [object Object]\nReturned:5 obj.length:5\nReturned:6 obj.length:6\nReturned:7 obj.length:7\nReturned:8 obj.length:8\nReturned:10 obj.length:10\nReturned:15 obj.length:15\n<<< Stop push test for object: [object Object]\n>>> Start push test for object: [object Object]\nReturned:0 obj.length:0\nReturned:1 obj.length:1\nReturned:2 obj.length:2\nReturned:3 obj.length:3\nReturned:5 obj.length:5\nReturned:10 obj.length:10\n<<< Stop push test for object: [object Object]\n");
