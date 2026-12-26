/*---
description: chakracore Prototypes/initProto.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

function write(v) { WScript.Echo(v + ""); }

function doEval(str)
{
    try {
        write(str + " = " + eval(str));
    } catch (e) { 
        write(str + " = err: " + e);
    }
}

function check(type)
{
    doEval(type + ".prototype");
    doEval("typeof("+ type + ".prototype)");
    doEval(type + ".prototype.length");
    doEval("typeof("+ type + ".prototype.length)");
    doEval(type + ".prototype.toString()");
}

var types = [ 
    "Array",
    "Boolean",
    "Date",
    //"Function", // TODO: Check the function.toString
    "Number",
    "RegExp",
    "String"
]

for (var i=0; i< types.length; i++)
{
    check(types[i]);
}

;__ce.end("Array.prototype = \ntypeof(Array.prototype) = object\nArray.prototype.length = 0\ntypeof(Array.prototype.length) = number\nArray.prototype.toString() = \nBoolean.prototype = false\ntypeof(Boolean.prototype) = object\nBoolean.prototype.length = undefined\ntypeof(Boolean.prototype.length) = undefined\nBoolean.prototype.toString() = false\nDate.prototype = err: TypeError: Date.prototype.toString: 'this' is not a Date object\ntypeof(Date.prototype) = object\nDate.prototype.length = undefined\ntypeof(Date.prototype.length) = undefined\nDate.prototype.toString() = err: TypeError: Date.prototype.toString: 'this' is not a Date object\nNumber.prototype = 0\ntypeof(Number.prototype) = object\nNumber.prototype.length = undefined\ntypeof(Number.prototype.length) = undefined\nNumber.prototype.toString() = 0\nRegExp.prototype = err: TypeError: RegExp.prototype.toString: 'this' is not a RegExp object\ntypeof(RegExp.prototype) = object\nRegExp.prototype.length = undefined\ntypeof(RegExp.prototype.length) = undefined\nRegExp.prototype.toString() = err: TypeError: RegExp.prototype.toString: 'this' is not a RegExp object\nString.prototype = \ntypeof(String.prototype) = object\nString.prototype.length = 0\ntypeof(String.prototype.length) = number\nString.prototype.toString() = \n");
