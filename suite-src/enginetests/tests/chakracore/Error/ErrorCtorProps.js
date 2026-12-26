/*---
description: chakracore Error/ErrorCtorProps.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

var ctors = [Error, EvalError, RangeError, ReferenceError, SyntaxError, TypeError, URIError];
safeCall(eval, "ctors.push(RegExpError);");
safeCall(eval, "ctors.push(ConversionError);");

var props = ["message", "name", "description", "call", "apply"];

for (var i in ctors)
{
    Test(ctors[i]);
}

function Test(ctor)
{
    WScript.Echo("---------------------------------");
    WScript.Echo("toString(): " + ctor.toString());
    for (var j in props)
    {
        var prop = props[j];
        WScript.Echo("Property: '" + prop + "'");
        WScript.Echo("Value: '" + ctor[prop] + "'");
        WScript.Echo("hasOwnProperty: " + ctor.hasOwnProperty(prop));
    }
    WScript.Echo();
}

function safeCall(f) {
    var args = [];
    for (var a = 1; a < arguments.length; ++a)
        args.push(arguments[a]);
    try {
        return f.apply(this, args);
    } catch (ex) {
        WScript.Echo(ex.name + ": " + ex.message);
    }
}

;__ce.end("ReferenceError: 'RegExpError' is not defined\nReferenceError: 'ConversionError' is not defined\n---------------------------------\ntoString(): function Error() { [native code] }\nProperty: 'message'\nValue: 'undefined'\nhasOwnProperty: false\nProperty: 'name'\nValue: 'Error'\nhasOwnProperty: true\nProperty: 'description'\nValue: 'undefined'\nhasOwnProperty: false\nProperty: 'call'\nValue: 'function call() { [native code] }'\nhasOwnProperty: false\nProperty: 'apply'\nValue: 'function apply() { [native code] }'\nhasOwnProperty: false\n\n---------------------------------\ntoString(): function EvalError() { [native code] }\nProperty: 'message'\nValue: 'undefined'\nhasOwnProperty: false\nProperty: 'name'\nValue: 'EvalError'\nhasOwnProperty: true\nProperty: 'description'\nValue: 'undefined'\nhasOwnProperty: false\nProperty: 'call'\nValue: 'function call() { [native code] }'\nhasOwnProperty: false\nProperty: 'apply'\nValue: 'function apply() { [native code] }'\nhasOwnProperty: false\n\n---------------------------------\ntoString(): function RangeError() { [native code] }\nProperty: 'message'\nValue: 'undefined'\nhasOwnProperty: false\nProperty: 'name'\nValue: 'RangeError'\nhasOwnProperty: true\nProperty: 'description'\nValue: 'undefined'\nhasOwnProperty: false\nProperty: 'call'\nValue: 'function call() { [native code] }'\nhasOwnProperty: false\nProperty: 'apply'\nValue: 'function apply() { [native code] }'\nhasOwnProperty: false\n\n---------------------------------\ntoString(): function ReferenceError() { [native code] }\nProperty: 'message'\nValue: 'undefined'\nhasOwnProperty: false\nProperty: 'name'\nValue: 'ReferenceError'\nhasOwnProperty: true\nProperty: 'description'\nValue: 'undefined'\nhasOwnProperty: false\nProperty: 'call'\nValue: 'function call() { [native code] }'\nhasOwnProperty: false\nProperty: 'apply'\nValue: 'function apply() { [native code] }'\nhasOwnProperty: false\n\n---------------------------------\ntoString(): function SyntaxError() { [native code] }\nProperty: 'message'\nValue: 'undefined'\nhasOwnProperty: false\nProperty: 'name'\nValue: 'SyntaxError'\nhasOwnProperty: true\nProperty: 'description'\nValue: 'undefined'\nhasOwnProperty: false\nProperty: 'call'\nValue: 'function call() { [native code] }'\nhasOwnProperty: false\nProperty: 'apply'\nValue: 'function apply() { [native code] }'\nhasOwnProperty: false\n\n---------------------------------\ntoString(): function TypeError() { [native code] }\nProperty: 'message'\nValue: 'undefined'\nhasOwnProperty: false\nProperty: 'name'\nValue: 'TypeError'\nhasOwnProperty: true\nProperty: 'description'\nValue: 'undefined'\nhasOwnProperty: false\nProperty: 'call'\nValue: 'function call() { [native code] }'\nhasOwnProperty: false\nProperty: 'apply'\nValue: 'function apply() { [native code] }'\nhasOwnProperty: false\n\n---------------------------------\ntoString(): function URIError() { [native code] }\nProperty: 'message'\nValue: 'undefined'\nhasOwnProperty: false\nProperty: 'name'\nValue: 'URIError'\nhasOwnProperty: true\nProperty: 'description'\nValue: 'undefined'\nhasOwnProperty: false\nProperty: 'call'\nValue: 'function call() { [native code] }'\nhasOwnProperty: false\nProperty: 'apply'\nValue: 'function apply() { [native code] }'\nhasOwnProperty: false\n\n");
