/*---
description: chakracore Object/defineProperty.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

function TestDefineProperty(desc, testName) {
    WScript.Echo(testName);
    CatchAndWriteExceptions(function () {
        Object.defineProperty(new Object(), "foo", desc);
        WScript.Echo("Success");
    });
}

function CatchAndWriteExceptions(func) {
    try {
        func();
    }
    catch (e) {
        WScript.Echo(e.name + ": " + e.number);
    }
}

var bools = [true, false];
var boolsExtended = [true, false];
boolsExtended[2] = undefined;  // Work around WOOB 1099317 in compat mode

var desc;

for (var includeValue in bools) {
    for (var includeWritable in boolsExtended) {
        for (var includeGetter in bools) {
            for (var includeSetter in bools) {
                var s = "";
                var b;
                desc = {};

                b = bools[includeValue];
                if (b) { desc.value = "fooValue"; s += "value; "; }

                b = boolsExtended[includeWritable];
                if (b !== undefined) { desc.writable = b; s += "writable=" + b + "; "; }

                b = bools[includeGetter];
                if (b) { desc.get = function () { return "aValue"; }; s += "getter; "; }

                b = bools[includeSetter];
                if (b) { desc.set = function (v) { }; s += "setter; "; }

                TestDefineProperty(desc, s);
            }
        }
    }
}

;__ce.end("value; writable=true; getter; setter; \nTypeError: -2146827843\nvalue; writable=true; getter; \nTypeError: -2146827843\nvalue; writable=true; setter; \nTypeError: -2146827843\nvalue; writable=true; \nSuccess\nvalue; writable=false; getter; setter; \nTypeError: -2146827843\nvalue; writable=false; getter; \nTypeError: -2146827843\nvalue; writable=false; setter; \nTypeError: -2146827843\nvalue; writable=false; \nSuccess\nvalue; getter; setter; \nTypeError: -2146827843\nvalue; getter; \nTypeError: -2146827843\nvalue; setter; \nTypeError: -2146827843\nvalue; \nSuccess\nwritable=true; getter; setter; \nTypeError: -2146823252\nwritable=true; getter; \nTypeError: -2146823252\nwritable=true; setter; \nTypeError: -2146823252\nwritable=true; \nSuccess\nwritable=false; getter; setter; \nTypeError: -2146823251\nwritable=false; getter; \nTypeError: -2146823251\nwritable=false; setter; \nTypeError: -2146823251\nwritable=false; \nSuccess\ngetter; setter; \nSuccess\ngetter; \nSuccess\nsetter; \nSuccess\n\nSuccess\n");
