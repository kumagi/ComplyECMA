/*---
description: chakracore Array/reverse1.js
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

function InitObject(obj, len, mult, putUndefined) {
    for (var i=0; i<n; i++) {
        if ((i % mult) == 0)
        {
            obj[i] = i * i + 1;
        }
        else
        {
            if (putUndefined)
            {
                obj[i] = undefined;
            }
        }
    }

    obj[len-1] = "last";
    obj.length = len;

    return obj;
}

function ToString(obj) {
    var str = "";
    for (var i=0; i<obj.length; i++)
        str += obj[i] + ",";

    return str + ":: Length: " + obj.length;
}

function TestReverse(obj) {
    write(">>> Start reverse test for object: " + obj);

    write("Before Orig: " + ToString(obj));

    var res = Array.prototype.reverse.call(obj);

    write("After  Orig: " + ToString(obj));
    write("Result     : " + ToString(res));

    write("<<< Stop reverse test for object: " + obj);
}

function Main(putUndefined) {
    var testList = new Array(new Array(), new Array(), new Array(), new Array(), new Array());
    for (var i=0;i<testList.length;i++) {
        TestReverse(InitObject(testList[i], n + i, i+1, putUndefined));
    }

    testList = new Array(new Object(), new Object(), new Object(), new Object(), new Object());
    for (var i=0;i<testList.length;i++) {
        TestReverse(InitObject(testList[i], n + i, i+1, putUndefined));
    }

    testList = new Array(new Number(10), new Number(10), new Number(10), new Number(10), new Number(10));
    for (var i=0;i<testList.length;i++) {
        TestReverse(InitObject(testList[i], n + i, i, putUndefined));
    }

    testList = new Array(new Boolean(false), new Boolean(false), new Boolean(false), new Boolean(false), new Boolean(false));
    for (var i=0;i<testList.length;i++) {
        TestReverse(InitObject(testList[i], n + i, i, putUndefined));
    }
}

function ProtoCheck() {
    Array.prototype[1]=12;
    var arr=new Array(2)
    write(arr.reverse())

    Object.prototype[1]=10;
    var o=new Object();
    o.length = 2;
    var o1 = Array.prototype.reverse.call(o);

    write(Array.prototype.join.call(o));
    write(Array.prototype.join.call(o1));
}

Main(false);
Main(true);

ProtoCheck();
;__ce.end(">>> Start reverse test for object: 1,2,5,10,last\nBefore Orig: 1,2,5,10,last,:: Length: 5\nAfter  Orig: last,10,5,2,1,:: Length: 5\nResult     : last,10,5,2,1,:: Length: 5\n<<< Stop reverse test for object: last,10,5,2,1\n>>> Start reverse test for object: 1,,5,,17,last\nBefore Orig: 1,undefined,5,undefined,17,last,:: Length: 6\nAfter  Orig: last,17,undefined,5,undefined,1,:: Length: 6\nResult     : last,17,undefined,5,undefined,1,:: Length: 6\n<<< Stop reverse test for object: last,17,,5,,1\n>>> Start reverse test for object: 1,,,10,,,last\nBefore Orig: 1,undefined,undefined,10,undefined,undefined,last,:: Length: 7\nAfter  Orig: last,undefined,undefined,10,undefined,undefined,1,:: Length: 7\nResult     : last,undefined,undefined,10,undefined,undefined,1,:: Length: 7\n<<< Stop reverse test for object: last,,,10,,,1\n>>> Start reverse test for object: 1,,,,17,,,last\nBefore Orig: 1,undefined,undefined,undefined,17,undefined,undefined,last,:: Length: 8\nAfter  Orig: last,undefined,undefined,17,undefined,undefined,undefined,1,:: Length: 8\nResult     : last,undefined,undefined,17,undefined,undefined,undefined,1,:: Length: 8\n<<< Stop reverse test for object: last,,,17,,,,1\n>>> Start reverse test for object: 1,,,,,,,,last\nBefore Orig: 1,undefined,undefined,undefined,undefined,undefined,undefined,undefined,last,:: Length: 9\nAfter  Orig: last,undefined,undefined,undefined,undefined,undefined,undefined,undefined,1,:: Length: 9\nResult     : last,undefined,undefined,undefined,undefined,undefined,undefined,undefined,1,:: Length: 9\n<<< Stop reverse test for object: last,,,,,,,,1\n>>> Start reverse test for object: [object Object]\nBefore Orig: 1,2,5,10,last,:: Length: 5\nAfter  Orig: last,10,5,2,1,:: Length: 5\nResult     : last,10,5,2,1,:: Length: 5\n<<< Stop reverse test for object: [object Object]\n>>> Start reverse test for object: [object Object]\nBefore Orig: 1,undefined,5,undefined,17,last,:: Length: 6\nAfter  Orig: last,17,undefined,5,undefined,1,:: Length: 6\nResult     : last,17,undefined,5,undefined,1,:: Length: 6\n<<< Stop reverse test for object: [object Object]\n>>> Start reverse test for object: [object Object]\nBefore Orig: 1,undefined,undefined,10,undefined,undefined,last,:: Length: 7\nAfter  Orig: last,undefined,undefined,10,undefined,undefined,1,:: Length: 7\nResult     : last,undefined,undefined,10,undefined,undefined,1,:: Length: 7\n<<< Stop reverse test for object: [object Object]\n>>> Start reverse test for object: [object Object]\nBefore Orig: 1,undefined,undefined,undefined,17,undefined,undefined,last,:: Length: 8\nAfter  Orig: last,undefined,undefined,17,undefined,undefined,undefined,1,:: Length: 8\nResult     : last,undefined,undefined,17,undefined,undefined,undefined,1,:: Length: 8\n<<< Stop reverse test for object: [object Object]\n>>> Start reverse test for object: [object Object]\nBefore Orig: 1,undefined,undefined,undefined,undefined,undefined,undefined,undefined,last,:: Length: 9\nAfter  Orig: last,undefined,undefined,undefined,undefined,undefined,undefined,undefined,1,:: Length: 9\nResult     : last,undefined,undefined,undefined,undefined,undefined,undefined,undefined,1,:: Length: 9\n<<< Stop reverse test for object: [object Object]\n>>> Start reverse test for object: 10\nBefore Orig: undefined,undefined,undefined,undefined,last,:: Length: 5\nAfter  Orig: last,undefined,undefined,undefined,undefined,:: Length: 5\nResult     : last,undefined,undefined,undefined,undefined,:: Length: 5\n<<< Stop reverse test for object: 10\n>>> Start reverse test for object: 10\nBefore Orig: 1,2,5,10,17,last,:: Length: 6\nAfter  Orig: last,17,10,5,2,1,:: Length: 6\nResult     : last,17,10,5,2,1,:: Length: 6\n<<< Stop reverse test for object: 10\n>>> Start reverse test for object: 10\nBefore Orig: 1,undefined,5,undefined,17,undefined,last,:: Length: 7\nAfter  Orig: last,undefined,17,undefined,5,undefined,1,:: Length: 7\nResult     : last,undefined,17,undefined,5,undefined,1,:: Length: 7\n<<< Stop reverse test for object: 10\n>>> Start reverse test for object: 10\nBefore Orig: 1,undefined,undefined,10,undefined,undefined,undefined,last,:: Length: 8\nAfter  Orig: last,undefined,undefined,undefined,10,undefined,undefined,1,:: Length: 8\nResult     : last,undefined,undefined,undefined,10,undefined,undefined,1,:: Length: 8\n<<< Stop reverse test for object: 10\n>>> Start reverse test for object: 10\nBefore Orig: 1,undefined,undefined,undefined,17,undefined,undefined,undefined,last,:: Length: 9\nAfter  Orig: last,undefined,undefined,undefined,17,undefined,undefined,undefined,1,:: Length: 9\nResult     : last,undefined,undefined,undefined,17,undefined,undefined,undefined,1,:: Length: 9\n<<< Stop reverse test for object: 10\n>>> Start reverse test for object: false\nBefore Orig: undefined,undefined,undefined,undefined,last,:: Length: 5\nAfter  Orig: last,undefined,undefined,undefined,undefined,:: Length: 5\nResult     : last,undefined,undefined,undefined,undefined,:: Length: 5\n<<< Stop reverse test for object: false\n>>> Start reverse test for object: false\nBefore Orig: 1,2,5,10,17,last,:: Length: 6\nAfter  Orig: last,17,10,5,2,1,:: Length: 6\nResult     : last,17,10,5,2,1,:: Length: 6\n<<< Stop reverse test for object: false\n>>> Start reverse test for object: false\nBefore Orig: 1,undefined,5,undefined,17,undefined,last,:: Length: 7\nAfter  Orig: last,undefined,17,undefined,5,undefined,1,:: Length: 7\nResult     : last,undefined,17,undefined,5,undefined,1,:: Length: 7\n<<< Stop reverse test for object: false\n>>> Start reverse test for object: false\nBefore Orig: 1,undefined,undefined,10,undefined,undefined,undefined,last,:: Length: 8\nAfter  Orig: last,undefined,undefined,undefined,10,undefined,undefined,1,:: Length: 8\nResult     : last,undefined,undefined,undefined,10,undefined,undefined,1,:: Length: 8\n<<< Stop reverse test for object: false\n>>> Start reverse test for object: false\nBefore Orig: 1,undefined,undefined,undefined,17,undefined,undefined,undefined,last,:: Length: 9\nAfter  Orig: last,undefined,undefined,undefined,17,undefined,undefined,undefined,1,:: Length: 9\nResult     : last,undefined,undefined,undefined,17,undefined,undefined,undefined,1,:: Length: 9\n<<< Stop reverse test for object: false\n>>> Start reverse test for object: 1,2,5,10,last\nBefore Orig: 1,2,5,10,last,:: Length: 5\nAfter  Orig: last,10,5,2,1,:: Length: 5\nResult     : last,10,5,2,1,:: Length: 5\n<<< Stop reverse test for object: last,10,5,2,1\n>>> Start reverse test for object: 1,,5,,17,last\nBefore Orig: 1,undefined,5,undefined,17,last,:: Length: 6\nAfter  Orig: last,17,undefined,5,undefined,1,:: Length: 6\nResult     : last,17,undefined,5,undefined,1,:: Length: 6\n<<< Stop reverse test for object: last,17,,5,,1\n>>> Start reverse test for object: 1,,,10,,,last\nBefore Orig: 1,undefined,undefined,10,undefined,undefined,last,:: Length: 7\nAfter  Orig: last,undefined,undefined,10,undefined,undefined,1,:: Length: 7\nResult     : last,undefined,undefined,10,undefined,undefined,1,:: Length: 7\n<<< Stop reverse test for object: last,,,10,,,1\n>>> Start reverse test for object: 1,,,,17,,,last\nBefore Orig: 1,undefined,undefined,undefined,17,undefined,undefined,last,:: Length: 8\nAfter  Orig: last,undefined,undefined,17,undefined,undefined,undefined,1,:: Length: 8\nResult     : last,undefined,undefined,17,undefined,undefined,undefined,1,:: Length: 8\n<<< Stop reverse test for object: last,,,17,,,,1\n>>> Start reverse test for object: 1,,,,,,,,last\nBefore Orig: 1,undefined,undefined,undefined,undefined,undefined,undefined,undefined,last,:: Length: 9\nAfter  Orig: last,undefined,undefined,undefined,undefined,undefined,undefined,undefined,1,:: Length: 9\nResult     : last,undefined,undefined,undefined,undefined,undefined,undefined,undefined,1,:: Length: 9\n<<< Stop reverse test for object: last,,,,,,,,1\n>>> Start reverse test for object: [object Object]\nBefore Orig: 1,2,5,10,last,:: Length: 5\nAfter  Orig: last,10,5,2,1,:: Length: 5\nResult     : last,10,5,2,1,:: Length: 5\n<<< Stop reverse test for object: [object Object]\n>>> Start reverse test for object: [object Object]\nBefore Orig: 1,undefined,5,undefined,17,last,:: Length: 6\nAfter  Orig: last,17,undefined,5,undefined,1,:: Length: 6\nResult     : last,17,undefined,5,undefined,1,:: Length: 6\n<<< Stop reverse test for object: [object Object]\n>>> Start reverse test for object: [object Object]\nBefore Orig: 1,undefined,undefined,10,undefined,undefined,last,:: Length: 7\nAfter  Orig: last,undefined,undefined,10,undefined,undefined,1,:: Length: 7\nResult     : last,undefined,undefined,10,undefined,undefined,1,:: Length: 7\n<<< Stop reverse test for object: [object Object]\n>>> Start reverse test for object: [object Object]\nBefore Orig: 1,undefined,undefined,undefined,17,undefined,undefined,last,:: Length: 8\nAfter  Orig: last,undefined,undefined,17,undefined,undefined,undefined,1,:: Length: 8\nResult     : last,undefined,undefined,17,undefined,undefined,undefined,1,:: Length: 8\n<<< Stop reverse test for object: [object Object]\n>>> Start reverse test for object: [object Object]\nBefore Orig: 1,undefined,undefined,undefined,undefined,undefined,undefined,undefined,last,:: Length: 9\nAfter  Orig: last,undefined,undefined,undefined,undefined,undefined,undefined,undefined,1,:: Length: 9\nResult     : last,undefined,undefined,undefined,undefined,undefined,undefined,undefined,1,:: Length: 9\n<<< Stop reverse test for object: [object Object]\n>>> Start reverse test for object: 10\nBefore Orig: undefined,undefined,undefined,undefined,last,:: Length: 5\nAfter  Orig: last,undefined,undefined,undefined,undefined,:: Length: 5\nResult     : last,undefined,undefined,undefined,undefined,:: Length: 5\n<<< Stop reverse test for object: 10\n>>> Start reverse test for object: 10\nBefore Orig: 1,2,5,10,17,last,:: Length: 6\nAfter  Orig: last,17,10,5,2,1,:: Length: 6\nResult     : last,17,10,5,2,1,:: Length: 6\n<<< Stop reverse test for object: 10\n>>> Start reverse test for object: 10\nBefore Orig: 1,undefined,5,undefined,17,undefined,last,:: Length: 7\nAfter  Orig: last,undefined,17,undefined,5,undefined,1,:: Length: 7\nResult     : last,undefined,17,undefined,5,undefined,1,:: Length: 7\n<<< Stop reverse test for object: 10\n>>> Start reverse test for object: 10\nBefore Orig: 1,undefined,undefined,10,undefined,undefined,undefined,last,:: Length: 8\nAfter  Orig: last,undefined,undefined,undefined,10,undefined,undefined,1,:: Length: 8\nResult     : last,undefined,undefined,undefined,10,undefined,undefined,1,:: Length: 8\n<<< Stop reverse test for object: 10\n>>> Start reverse test for object: 10\nBefore Orig: 1,undefined,undefined,undefined,17,undefined,undefined,undefined,last,:: Length: 9\nAfter  Orig: last,undefined,undefined,undefined,17,undefined,undefined,undefined,1,:: Length: 9\nResult     : last,undefined,undefined,undefined,17,undefined,undefined,undefined,1,:: Length: 9\n<<< Stop reverse test for object: 10\n>>> Start reverse test for object: false\nBefore Orig: undefined,undefined,undefined,undefined,last,:: Length: 5\nAfter  Orig: last,undefined,undefined,undefined,undefined,:: Length: 5\nResult     : last,undefined,undefined,undefined,undefined,:: Length: 5\n<<< Stop reverse test for object: false\n>>> Start reverse test for object: false\nBefore Orig: 1,2,5,10,17,last,:: Length: 6\nAfter  Orig: last,17,10,5,2,1,:: Length: 6\nResult     : last,17,10,5,2,1,:: Length: 6\n<<< Stop reverse test for object: false\n>>> Start reverse test for object: false\nBefore Orig: 1,undefined,5,undefined,17,undefined,last,:: Length: 7\nAfter  Orig: last,undefined,17,undefined,5,undefined,1,:: Length: 7\nResult     : last,undefined,17,undefined,5,undefined,1,:: Length: 7\n<<< Stop reverse test for object: false\n>>> Start reverse test for object: false\nBefore Orig: 1,undefined,undefined,10,undefined,undefined,undefined,last,:: Length: 8\nAfter  Orig: last,undefined,undefined,undefined,10,undefined,undefined,1,:: Length: 8\nResult     : last,undefined,undefined,undefined,10,undefined,undefined,1,:: Length: 8\n<<< Stop reverse test for object: false\n>>> Start reverse test for object: false\nBefore Orig: 1,undefined,undefined,undefined,17,undefined,undefined,undefined,last,:: Length: 9\nAfter  Orig: last,undefined,undefined,undefined,17,undefined,undefined,undefined,1,:: Length: 9\nResult     : last,undefined,undefined,undefined,17,undefined,undefined,undefined,1,:: Length: 9\n<<< Stop reverse test for object: false\n12,12\n10,10\n10,10\n");
