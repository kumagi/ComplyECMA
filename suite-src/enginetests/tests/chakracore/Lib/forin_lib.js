/*---
description: chakracore Lib/forin_lib.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------


var global = this;
function Dump(s)
{
    var o = global[s];
    if (!o) { return; }
    WScript.Echo("for..in " + s);
    for (var i in o)
    {
        WScript.Echo("  " + i + " = " + o[i]);
    }
    WScript.Echo("for..in " + s + " (with blah)");
    o.blah = "b";
    for (var i in o)
    {
        WScript.Echo("  " + i + " = " + o[i]);
    
    }
    try
    {
        var newobj = new o();
        WScript.Echo("for..in new " + s);
        for (var i in newobj)
        {
            WScript.Echo("  " + i + " = " + newobj[i]);
    
        }

        WScript.Echo("for..in " + s + " (with prototype.blah2)");
        o.prototype.blah2 = s;
        for (var i in newobj)
        {
            WScript.Echo("  " + i + " = " + newobj[i]);
    
        }
    } 
    catch (e)
    {
    }
    WScript.Echo();
}



Dump("Object");
Dump("Array");
Dump("String");
Dump("Function");
Dump("Math");
Dump("JSON");
Dump("Number");
Dump("Boolean");
Dump("Date");
Dump("RegExp");

;__ce.end("for..in Object\nfor..in Object (with blah)\n  blah = b\nfor..in new Object\nfor..in Object (with prototype.blah2)\n  blah2 = Object\n\nfor..in Array\n  blah2 = Object\nfor..in Array (with blah)\n  blah = b\n  blah2 = Object\nfor..in new Array\n  blah2 = Object\nfor..in Array (with prototype.blah2)\n  blah2 = Array\n\nfor..in String\n  blah2 = Object\nfor..in String (with blah)\n  blah = b\n  blah2 = Object\nfor..in new String\n  blah2 = Object\nfor..in String (with prototype.blah2)\n  blah2 = String\n\nfor..in Function\n  blah2 = Object\nfor..in Function (with blah)\n  blah = b\n  blah2 = Object\nfor..in new Function\n  blah2 = Object\nfor..in Function (with prototype.blah2)\n  blah2 = Function\n\nfor..in Math\n  blah2 = Object\nfor..in Math (with blah)\n  blah = b\n  blah2 = Object\n\nfor..in JSON\n  blah2 = Object\nfor..in JSON (with blah)\n  blah = b\n  blah2 = Object\n\nfor..in Number\n  blah2 = Function\nfor..in Number (with blah)\n  blah = b\n  blah2 = Function\nfor..in new Number\n  blah2 = Object\nfor..in Number (with prototype.blah2)\n  blah2 = Number\n\nfor..in Boolean\n  blah2 = Function\nfor..in Boolean (with blah)\n  blah = b\n  blah2 = Function\nfor..in new Boolean\n  blah2 = Object\nfor..in Boolean (with prototype.blah2)\n  blah2 = Boolean\n\nfor..in Date\n  blah2 = Function\nfor..in Date (with blah)\n  blah = b\n  blah2 = Function\nfor..in new Date\n  blah2 = Object\nfor..in Date (with prototype.blah2)\n  blah2 = Date\n\nfor..in RegExp\n  $1 = \n  $2 = \n  $3 = \n  $4 = \n  $5 = \n  $6 = \n  $7 = \n  $8 = \n  $9 = \n  input = \n  rightContext = \n  leftContext = \n  lastParen = \n  lastMatch = \n  blah2 = Function\nfor..in RegExp (with blah)\n  $1 = \n  $2 = \n  $3 = \n  $4 = \n  $5 = \n  $6 = \n  $7 = \n  $8 = \n  $9 = \n  input = \n  rightContext = \n  leftContext = \n  lastParen = \n  lastMatch = \n  blah = b\n  blah2 = Function\nfor..in new RegExp\n  blah2 = Object\nfor..in RegExp (with prototype.blah2)\n  blah2 = RegExp\n\n");
