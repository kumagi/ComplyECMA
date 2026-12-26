/*---
description: chakracore Lib/noargs.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

function write(v) { WScript.Echo(v + ""); }

write("escape = " + escape());
write("unescape = " + unescape());
write("eval = " + eval());
write("parseInt = " + parseInt());
write("parseFloat = " + parseFloat());
write("isNaN = " + isNaN());
write("isFinite = " + isFinite());
write("decodeURI = " + decodeURI());
write("encodeURI = " + encodeURI());
write("decodeURIComponent = " + decodeURIComponent());
write("encodeURIComponent = " + encodeURIComponent());
write("Object = " + Object());
write("Function = " + Function());
write("Array = " + Array());
write("String = " + String());
write("Boolean = " + Boolean());
write("Number = " + Number());
//write("Date = " + Date());
write("RegExp = " + RegExp());
write("Error = " + Error());
write("EvalError = " + EvalError());
write("RangeError = " + RangeError());
write("ReferenceError = " + ReferenceError());
write("SyntaxError = " + SyntaxError());
write("TypeError = " + TypeError());
write("URIError = " + URIError());
write("write: " + write);
;__ce.end("escape = undefined\nunescape = undefined\neval = undefined\nparseInt = NaN\nparseFloat = NaN\nisNaN = true\nisFinite = false\ndecodeURI = undefined\nencodeURI = undefined\ndecodeURIComponent = undefined\nencodeURIComponent = undefined\nObject = [object Object]\nFunction = function anonymous(\n) {\n}\nArray = \nString = \nBoolean = false\nNumber = 0\nRegExp = /(?:)/\nError = Error\nEvalError = EvalError\nRangeError = RangeError\nReferenceError = ReferenceError\nSyntaxError = SyntaxError\nTypeError = TypeError\nURIError = URIError\nwrite: function write(v) { WScript.Echo(v + \"\"); }\n");
