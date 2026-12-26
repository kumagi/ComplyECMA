/*---
description: chakracore Strings/concatmulti.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------


var tests = [
function (str)
{
    // Can't optimize
    return "<start> " + str + " <end>";
},

function(str, str2)
{
    // Can't optimize because the first two might not be string
    return str + str2 + " something";
},

function(str, str2)
{
    // Can't optimize, side effect ordering
    return str + " something " + str2;
},

function(str, str2)
{
    // Can't optimize, side effect ordering
    return str + (" something " + str2);
},

function(str)
{
    return ("<start> " + str) 
        + (str + " <end>");
},

function(str)
{
    return "<start> " + str + str + (str += "<extra>") + " <end>";
},

function(str)
{
    return "<start> " + str + str;
}


];


function test(func, str, str2)
{
    WScript.Echo("------------------------------------------");
    WScript.Echo(func(str, str2));
    WScript.Echo(func(str, str2));
}

function alltest(str, str2)
{
    WScript.Echo("==========================================");
    WScript.Echo("Input : " + str + " | " + str2);
    WScript.Echo("==========================================");
    for (var i = 0; i < tests.length; i++)
    {
        test(tests[i], str, str2);
    } 
}

alltest("x");
alltest(12);
alltest(true);


function A() {};
function B() {};
A.prototype.toString = function() { WScript.Echo("A.toString"); return "A"; }
B.prototype.toString = function() { WScript.Echo("B.toString"); return "B"; }


alltest(new A(), new B());

;__ce.end("==========================================\nInput : x | undefined\n==========================================\n------------------------------------------\n<start> x <end>\n<start> x <end>\n------------------------------------------\nxundefined something\nxundefined something\n------------------------------------------\nx something undefined\nx something undefined\n------------------------------------------\nx something undefined\nx something undefined\n------------------------------------------\n<start> xx <end>\n<start> xx <end>\n------------------------------------------\n<start> xxx<extra> <end>\n<start> xxx<extra> <end>\n------------------------------------------\n<start> xx\n<start> xx\n==========================================\nInput : 12 | undefined\n==========================================\n------------------------------------------\n<start> 12 <end>\n<start> 12 <end>\n------------------------------------------\nNaN something\nNaN something\n------------------------------------------\n12 something undefined\n12 something undefined\n------------------------------------------\n12 something undefined\n12 something undefined\n------------------------------------------\n<start> 1212 <end>\n<start> 1212 <end>\n------------------------------------------\n<start> 121212<extra> <end>\n<start> 121212<extra> <end>\n------------------------------------------\n<start> 1212\n<start> 1212\n==========================================\nInput : true | undefined\n==========================================\n------------------------------------------\n<start> true <end>\n<start> true <end>\n------------------------------------------\nNaN something\nNaN something\n------------------------------------------\ntrue something undefined\ntrue something undefined\n------------------------------------------\ntrue something undefined\ntrue something undefined\n------------------------------------------\n<start> truetrue <end>\n<start> truetrue <end>\n------------------------------------------\n<start> truetruetrue<extra> <end>\n<start> truetruetrue<extra> <end>\n------------------------------------------\n<start> truetrue\n<start> truetrue\n==========================================\nA.toString\nB.toString\nInput : A | B\n==========================================\n------------------------------------------\nA.toString\n<start> A <end>\nA.toString\n<start> A <end>\n------------------------------------------\nA.toString\nB.toString\nAB something\nA.toString\nB.toString\nAB something\n------------------------------------------\nA.toString\nB.toString\nA something B\nA.toString\nB.toString\nA something B\n------------------------------------------\nB.toString\nA.toString\nA something B\nB.toString\nA.toString\nA something B\n------------------------------------------\nA.toString\nA.toString\n<start> AA <end>\nA.toString\nA.toString\n<start> AA <end>\n------------------------------------------\nA.toString\nA.toString\nA.toString\n<start> AAA<extra> <end>\nA.toString\nA.toString\nA.toString\n<start> AAA<extra> <end>\n------------------------------------------\nA.toString\nA.toString\n<start> AA\nA.toString\nA.toString\n<start> AA\n");
