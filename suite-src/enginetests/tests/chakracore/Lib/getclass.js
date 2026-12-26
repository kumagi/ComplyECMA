/*---
description: chakracore Lib/getclass.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

function write(v) { WScript.Echo(v + ""); }

Array.prototype.getClass = Object.prototype.toString; 
Boolean.prototype.getClass = Object.prototype.toString;
Date.prototype.getClass = Object.prototype.toString;
Function.prototype.getClass = Object.prototype.toString; 
Number.prototype.getClass = Object.prototype.toString; 
RegExp.prototype.getClass = Object.prototype.toString; 
String.prototype.getClass = Object.prototype.toString; 

var a1 = new Array();
var b1 = new Boolean(false);
var d1 = new Date();
var f1 = new Function("return undefined;");
var n1 = new Number(+0);
var r1 = new RegExp();
var s1 = new String("hello");

write("a1.getClass()                : " + a1.getClass());
write("Array.prototype.getClass()   : " + Array.prototype.getClass());

write("b1.getClass()                : " + b1.getClass());
write("Boolean.prototype.getClass() : " + Boolean.prototype.getClass());

write("d1.getClass()                : " + d1.getClass());
write("Date.prototype.getClass()    : " + Date.prototype.getClass());

write("f1.getClass()                : " + f1.getClass());
write("Function.prototype.getClass(): " + Function.prototype.getClass());

write("n1.getClass()                : " + n1.getClass());
write("Number.prototype.getClass()  : " + Number.prototype.getClass());

write("r1.getClass()                : " + r1.getClass());
write("RegExp.prototype.getClass()  : " + RegExp.prototype.getClass());

write("s1.getClass()                : " + s1.getClass());
write("String.prototype.getClass()  : " + String.prototype.getClass());
;__ce.end("a1.getClass()                : [object Array]\nArray.prototype.getClass()   : [object Array]\nb1.getClass()                : [object Boolean]\nBoolean.prototype.getClass() : [object Boolean]\nd1.getClass()                : [object Date]\nDate.prototype.getClass()    : [object Object]\nf1.getClass()                : [object Function]\nFunction.prototype.getClass(): [object Function]\nn1.getClass()                : [object Number]\nNumber.prototype.getClass()  : [object Number]\nr1.getClass()                : [object RegExp]\nRegExp.prototype.getClass()  : [object Object]\ns1.getClass()                : [object String]\nString.prototype.getClass()  : [object String]\n");
