/*---
description: chakracore Object/TypeSnapshotEnumeration.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

function test0(testName, objectTypeName, o) {
    // Basic enumeration with no changes during enumeration
    enumerate(testName, objectTypeName, o, false /* deleteQ */, false /* addQ */, false /* addX */);
}

function test1(testName, objectTypeName, o) {
    // Delete a property during enumeration
    enumerate(testName, objectTypeName, o, true /* deleteQ */, false /* addQ */, false /* addX */);
}

function test2(testName, objectTypeName, o) {
    // Delete and re-add a property during enumeration
    enumerate(testName, objectTypeName, o, true /* deleteQ */, true /* addQ */, false /* addX */);
}

function test3(testName, objectTypeName, o) {
    // Add a previously-deleted property during enumeration
    delete o.q;
    enumerate(testName, objectTypeName, o, false /* deleteQ */, true /* addQ */, false /* addX */);
}

function test4(testName, objectTypeName, o) {
    // Add a new property during enumeration
    enumerate(testName, objectTypeName, o, false /* deleteQ */, false /* addQ */, true /* addX */);
}

function test5(testName, objectTypeName, o) {
    // Delete a property and add a new property during enumeration
    enumerate(testName, objectTypeName, o, true /* deleteQ */, false /* addQ */, true /* addX */);
}

function test6(testName, objectTypeName, o) {
    // Delete a property before enumeration and add a new property during enumeration
    delete o.q;
    enumerate(testName, objectTypeName, o, false /* deleteQ */, false /* addQ */, true /* addX */);
}

function test7(testName, objectTypeName, o) {
    // Delete, re-add, and add a new property during enumeration
    enumerate(testName, objectTypeName, o, true /* deleteQ */, true /* addQ */, true /* addX */);
}

function test8(testName, objectTypeName, o) {
    // Add a previously-deleted property and a new property during enumeration
    delete o.q;
    enumerate(testName, objectTypeName, o, false /* deleteQ */, true /* addQ */, true /* addX */);
}

var supportsEs5 = !!Object.getOwnPropertyNames;

var ObjectType = {
    PathTypeObject: 0,
    SimpleDictionaryTypeObject: 1,
    DictionaryTypeObject: 2,
    Array: 3,
    Es5Array: 4,
    Arguments: 5,
    DeferredTypeObject: 6
};

for(var i = 0; ; ++i) {
    var testName = "test" + i;
    var runTest = this[testName];
    if(!runTest)
        break;

    for(var objectTypeName in ObjectType)
        runTest(testName, objectTypeName, createObject(ObjectType[objectTypeName]));
    echo();

    for(var objectTypeName in ObjectType)
        runTest(testName + "<unordered>", objectTypeName, toUnordered(createObject(ObjectType[objectTypeName])));
    echo();
}

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

function createObject(objectType) {
    var o;
    if(objectType === ObjectType.PathTypeObject)
        o = { p: 0, q: 0 };
    else if(objectType === ObjectType.SimpleDictionaryTypeObject) {
        o = { p: 0, q: 0, r: 0 };
        delete o.r;
    } else if(objectType === ObjectType.DictionaryTypeObject) {
        o = { p: 0 };
        if(supportsEs5)
            Object.defineProperty(
                o,
                "q",
                {
                    configurable: true,
                    enumerable: true,
                    get: function () { return 0; },
                    set: function (v) { }
                });
    } else if(objectType === ObjectType.Array || objectType === ObjectType.Es5Array) {
        o = [0, 0];
        o.p = 0;
        o.q = 0;
        if(objectType === ObjectType.Es5Array && supportsEs5)
            Object.defineProperty(
                o,
                "1",
                {
                    configurable: true,
                    enumerable: true,
                    writable: false
                });
    } else if(objectType === ObjectType.Arguments) {
        o = arguments;
        o.p = 0;
        o.q = 0;
    } else if(objectType === ObjectType.DeferredTypeObject)
        o = JSON;
    return o;
}

function toUnordered(o) {
    var p;
    for(var i = 0; i < 32; ++i) {
        p = "toUnordered" + i;
        o[p] = 0;
        delete o[p];
    }
    return o;
}

function enumerate(testName, objectTypeName, o, deleteQ, addQ, addX) {
    var testHeader = testName + "(" + objectTypeName + "): ";

    var a;
    if(supportsEs5) {
        a = [];
        for(var p in o)
            a.push(p);

        var ownPropertyNames = Object.getOwnPropertyNames(o);
        var ownPropertyNamesMinusUnenumerable = [];
        for(var i = 0; i < ownPropertyNames.length; ++i)
            if(Object.getOwnPropertyDescriptor(o, ownPropertyNames[i]).enumerable)
                ownPropertyNamesMinusUnenumerable.push(ownPropertyNames[i]);
        ownPropertyNames = ownPropertyNamesMinusUnenumerable;
        if(a.length === ownPropertyNames.length) {
            for(var i = 0; i < a.length; ++i) {
                if(a[i] !== ownPropertyNames[i]) {
                    echo(testHeader + "FAIL: enumeration yielded different set or order of properties compared with getOwnPropertyNames. GetOwnPropertyNames returned:");
                    echo(testHeader + arrayToString(ownPropertyNames));
                    break;
                }
            }
        }
        else {
            echo(testHeader + "FAIL: enumeration yielded different number of properties compared with getOwnPropertyNames. GetOwnPropertyNames returned:");
            echo(testHeader + arrayToString(ownPropertyNames));
        }
    }

    a = [];
    for(var p in o) {
        a.push(p);
        if(deleteQ) {
            deleteQ = false;
            delete o.q;
        }
        if(addX) {
            addX = false;
            o.x = 0;
        }
        if(addQ) {
            addQ = false;
            o.q = 0;
        }
    }

    a.sort(); // don't verify the absolute enumeration order since it doesn't matter according to the spec
    var a2 = [];
    for(var i = 0; i < a.length; ++i)
        a2.push(a[i]);
    echo(testHeader + arrayToString(a2));
}

function arrayToString(a) {
    var s = "[";
    for(var i = 0; i < a.length; ++i) {
        if(i)
            s += ", ";
        s += a[i];
    }
    return s + "]";
}

function echo() {
    var doEcho;
    if(this.WScript)
        doEcho = function (s) { this.WScript.Echo(s); };
    else if(this.document)
        doEcho = function (s) {
            var div = this.document.createElement("div");
            div.innerText = s;
            this.document.body.appendChild(div);
        };
    else
        doEcho = function (s) { this.print(s); };
    echo = function () {
        var s = "";
        for(var i = 0; i < arguments.length; ++i)
            s += arguments[i];
        doEcho(s);
    };
    echo.apply(this, arguments);
}

;__ce.end("test0(PathTypeObject): [p, q]\ntest0(SimpleDictionaryTypeObject): [p, q]\ntest0(DictionaryTypeObject): [p, q]\ntest0(Array): [0, 1, p, q]\ntest0(Es5Array): [0, 1, p, q]\ntest0(Arguments): [0, p, q]\ntest0(DeferredTypeObject): []\n\ntest0<unordered>(PathTypeObject): [p, q]\ntest0<unordered>(SimpleDictionaryTypeObject): [p, q]\ntest0<unordered>(DictionaryTypeObject): [p, q]\ntest0<unordered>(Array): [0, 1, p, q]\ntest0<unordered>(Es5Array): [0, 1, p, q]\ntest0<unordered>(Arguments): [0, p, q]\ntest0<unordered>(DeferredTypeObject): []\n\ntest1(PathTypeObject): [p]\ntest1(SimpleDictionaryTypeObject): [p]\ntest1(DictionaryTypeObject): [p]\ntest1(Array): [0, 1, p]\ntest1(Es5Array): [0, 1, p]\ntest1(Arguments): [0, p]\ntest1(DeferredTypeObject): []\n\ntest1<unordered>(PathTypeObject): [p]\ntest1<unordered>(SimpleDictionaryTypeObject): [p]\ntest1<unordered>(DictionaryTypeObject): [p]\ntest1<unordered>(Array): [0, 1, p]\ntest1<unordered>(Es5Array): [0, 1, p]\ntest1<unordered>(Arguments): [0, p]\ntest1<unordered>(DeferredTypeObject): []\n\ntest2(PathTypeObject): [p, q]\ntest2(SimpleDictionaryTypeObject): [p, q]\ntest2(DictionaryTypeObject): [p, q]\ntest2(Array): [0, 1, p, q]\ntest2(Es5Array): [0, 1, p, q]\ntest2(Arguments): [0, p, q]\ntest2(DeferredTypeObject): []\n\ntest2<unordered>(PathTypeObject): [p, q]\ntest2<unordered>(SimpleDictionaryTypeObject): [p, q]\ntest2<unordered>(DictionaryTypeObject): [p, q]\ntest2<unordered>(Array): [0, 1, p, q]\ntest2<unordered>(Es5Array): [0, 1, p, q]\ntest2<unordered>(Arguments): [0, p, q]\ntest2<unordered>(DeferredTypeObject): []\n\ntest3(PathTypeObject): [p]\ntest3(SimpleDictionaryTypeObject): [p]\ntest3(DictionaryTypeObject): [p, q]\ntest3(Array): [0, 1, p]\ntest3(Es5Array): [0, 1, p, q]\ntest3(Arguments): [0, p]\ntest3(DeferredTypeObject): []\n\ntest3<unordered>(PathTypeObject): [p]\ntest3<unordered>(SimpleDictionaryTypeObject): [p]\ntest3<unordered>(DictionaryTypeObject): [p, q]\ntest3<unordered>(Array): [0, 1, p]\ntest3<unordered>(Es5Array): [0, 1, p, q]\ntest3<unordered>(Arguments): [0, p]\ntest3<unordered>(DeferredTypeObject): []\n\ntest4(PathTypeObject): [p, q]\ntest4(SimpleDictionaryTypeObject): [p, q]\ntest4(DictionaryTypeObject): [p, q]\ntest4(Array): [0, 1, p, q]\ntest4(Es5Array): [0, 1, p, q]\ntest4(Arguments): [0, p, q]\ntest4(DeferredTypeObject): []\n\ntest4<unordered>(PathTypeObject): [p, q]\ntest4<unordered>(SimpleDictionaryTypeObject): [p, q]\ntest4<unordered>(DictionaryTypeObject): [p, q]\ntest4<unordered>(Array): [0, 1, p, q]\ntest4<unordered>(Es5Array): [0, 1, p, q]\ntest4<unordered>(Arguments): [0, p, q]\ntest4<unordered>(DeferredTypeObject): []\n\ntest5(PathTypeObject): [p]\ntest5(SimpleDictionaryTypeObject): [p]\ntest5(DictionaryTypeObject): [p]\ntest5(Array): [0, 1, p]\ntest5(Es5Array): [0, 1, p]\ntest5(Arguments): [0, p]\ntest5(DeferredTypeObject): []\n\ntest5<unordered>(PathTypeObject): [p]\ntest5<unordered>(SimpleDictionaryTypeObject): [p]\ntest5<unordered>(DictionaryTypeObject): [p]\ntest5<unordered>(Array): [0, 1, p]\ntest5<unordered>(Es5Array): [0, 1, p]\ntest5<unordered>(Arguments): [0, p]\ntest5<unordered>(DeferredTypeObject): []\n\ntest6(PathTypeObject): [p]\ntest6(SimpleDictionaryTypeObject): [p]\ntest6(DictionaryTypeObject): [p]\ntest6(Array): [0, 1, p]\ntest6(Es5Array): [0, 1, p]\ntest6(Arguments): [0, p]\ntest6(DeferredTypeObject): []\n\ntest6<unordered>(PathTypeObject): [p]\ntest6<unordered>(SimpleDictionaryTypeObject): [p]\ntest6<unordered>(DictionaryTypeObject): [p]\ntest6<unordered>(Array): [0, 1, p]\ntest6<unordered>(Es5Array): [0, 1, p]\ntest6<unordered>(Arguments): [0, p]\ntest6<unordered>(DeferredTypeObject): []\n\ntest7(PathTypeObject): [p, q]\ntest7(SimpleDictionaryTypeObject): [p, q]\ntest7(DictionaryTypeObject): [p, q]\ntest7(Array): [0, 1, p, q]\ntest7(Es5Array): [0, 1, p, q]\ntest7(Arguments): [0, p, q]\ntest7(DeferredTypeObject): []\n\ntest7<unordered>(PathTypeObject): [p, q]\ntest7<unordered>(SimpleDictionaryTypeObject): [p, q]\ntest7<unordered>(DictionaryTypeObject): [p, q]\ntest7<unordered>(Array): [0, 1, p, q]\ntest7<unordered>(Es5Array): [0, 1, p, q]\ntest7<unordered>(Arguments): [0, p, q]\ntest7<unordered>(DeferredTypeObject): []\n\ntest8(PathTypeObject): [p]\ntest8(SimpleDictionaryTypeObject): [p]\ntest8(DictionaryTypeObject): [p, q]\ntest8(Array): [0, 1, p]\ntest8(Es5Array): [0, 1, p, q]\ntest8(Arguments): [0, p]\ntest8(DeferredTypeObject): []\n\ntest8<unordered>(PathTypeObject): [p]\ntest8<unordered>(SimpleDictionaryTypeObject): [p]\ntest8<unordered>(DictionaryTypeObject): [p, q]\ntest8<unordered>(Array): [0, 1, p]\ntest8<unordered>(Es5Array): [0, 1, p, q]\ntest8<unordered>(Arguments): [0, p]\ntest8<unordered>(DeferredTypeObject): []\n\n");
