/*---
description: chakracore Strings/replace.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

function write(v) { WScript.Echo(v + ""); }

function doEval(str) {
    var r;
    try {
        r = eval(str);
        write(str + ": result = " + r);
    } catch (e) {
        write("Exception: " + e);
    }

}

function f0()
{
    write("f0");

    return "f0";
}

function f1(x)
{
    write("f1 x: " + x);

    return "f1";
}

function f2(x,y)
{
    write("f2 x: " + x + " y: " + y);

    return "f2";
}

function f3(x,y,z)
{
    write("f3 x: " + x + " y: " + y + " z: " + z);
    write(z.substring(y, x.length));

    return "f3";
}

var s1 = new String("This is a some string value. 12.34");
var s2 = "This is a some string value. 12.34";

var search = ['"some"', 12, 34, "/[0-9]/", "/[0-9]+/", "/[0-9]+/g", "undefined", "null" ];
var replace= ['"any"', '""', "undefined", "null", "f0", "f1", "f2", "f3"];

for (var i=0; i<search.length; i++)
{
    for (var j=0; j<replace.length; j++)
    {
        doEval("s1.replace(" + search[i] + ", " + replace[j] + ");");
        doEval("s2.replace(" + search[i] + ", " + replace[j] + ");");
    }
}

//implicit calls
var called = false;
var replaceobj = {toString: function() { called = true; }};
"ABC".replace("D", replaceobj);
WScript.Echo (called);


;__ce.end("s1.replace(\"some\", \"any\");: result = This is a any string value. 12.34\ns2.replace(\"some\", \"any\");: result = This is a any string value. 12.34\ns1.replace(\"some\", \"\");: result = This is a  string value. 12.34\ns2.replace(\"some\", \"\");: result = This is a  string value. 12.34\ns1.replace(\"some\", undefined);: result = This is a undefined string value. 12.34\ns2.replace(\"some\", undefined);: result = This is a undefined string value. 12.34\ns1.replace(\"some\", null);: result = This is a null string value. 12.34\ns2.replace(\"some\", null);: result = This is a null string value. 12.34\nf0\ns1.replace(\"some\", f0);: result = This is a f0 string value. 12.34\nf0\ns2.replace(\"some\", f0);: result = This is a f0 string value. 12.34\nf1 x: some\ns1.replace(\"some\", f1);: result = This is a f1 string value. 12.34\nf1 x: some\ns2.replace(\"some\", f1);: result = This is a f1 string value. 12.34\nf2 x: some y: 10\ns1.replace(\"some\", f2);: result = This is a f2 string value. 12.34\nf2 x: some y: 10\ns2.replace(\"some\", f2);: result = This is a f2 string value. 12.34\nf3 x: some y: 10 z: This is a some string value. 12.34\n is a \ns1.replace(\"some\", f3);: result = This is a f3 string value. 12.34\nf3 x: some y: 10 z: This is a some string value. 12.34\n is a \ns2.replace(\"some\", f3);: result = This is a f3 string value. 12.34\ns1.replace(12, \"any\");: result = This is a some string value. any.34\ns2.replace(12, \"any\");: result = This is a some string value. any.34\ns1.replace(12, \"\");: result = This is a some string value. .34\ns2.replace(12, \"\");: result = This is a some string value. .34\ns1.replace(12, undefined);: result = This is a some string value. undefined.34\ns2.replace(12, undefined);: result = This is a some string value. undefined.34\ns1.replace(12, null);: result = This is a some string value. null.34\ns2.replace(12, null);: result = This is a some string value. null.34\nf0\ns1.replace(12, f0);: result = This is a some string value. f0.34\nf0\ns2.replace(12, f0);: result = This is a some string value. f0.34\nf1 x: 12\ns1.replace(12, f1);: result = This is a some string value. f1.34\nf1 x: 12\ns2.replace(12, f1);: result = This is a some string value. f1.34\nf2 x: 12 y: 29\ns1.replace(12, f2);: result = This is a some string value. f2.34\nf2 x: 12 y: 29\ns2.replace(12, f2);: result = This is a some string value. f2.34\nf3 x: 12 y: 29 z: This is a some string value. 12.34\nis is a some string value. \ns1.replace(12, f3);: result = This is a some string value. f3.34\nf3 x: 12 y: 29 z: This is a some string value. 12.34\nis is a some string value. \ns2.replace(12, f3);: result = This is a some string value. f3.34\ns1.replace(34, \"any\");: result = This is a some string value. 12.any\ns2.replace(34, \"any\");: result = This is a some string value. 12.any\ns1.replace(34, \"\");: result = This is a some string value. 12.\ns2.replace(34, \"\");: result = This is a some string value. 12.\ns1.replace(34, undefined);: result = This is a some string value. 12.undefined\ns2.replace(34, undefined);: result = This is a some string value. 12.undefined\ns1.replace(34, null);: result = This is a some string value. 12.null\ns2.replace(34, null);: result = This is a some string value. 12.null\nf0\ns1.replace(34, f0);: result = This is a some string value. 12.f0\nf0\ns2.replace(34, f0);: result = This is a some string value. 12.f0\nf1 x: 34\ns1.replace(34, f1);: result = This is a some string value. 12.f1\nf1 x: 34\ns2.replace(34, f1);: result = This is a some string value. 12.f1\nf2 x: 34 y: 32\ns1.replace(34, f2);: result = This is a some string value. 12.f2\nf2 x: 34 y: 32\ns2.replace(34, f2);: result = This is a some string value. 12.f2\nf3 x: 34 y: 32 z: This is a some string value. 12.34\nis is a some string value. 12.\ns1.replace(34, f3);: result = This is a some string value. 12.f3\nf3 x: 34 y: 32 z: This is a some string value. 12.34\nis is a some string value. 12.\ns2.replace(34, f3);: result = This is a some string value. 12.f3\ns1.replace(/[0-9]/, \"any\");: result = This is a some string value. any2.34\ns2.replace(/[0-9]/, \"any\");: result = This is a some string value. any2.34\ns1.replace(/[0-9]/, \"\");: result = This is a some string value. 2.34\ns2.replace(/[0-9]/, \"\");: result = This is a some string value. 2.34\ns1.replace(/[0-9]/, undefined);: result = This is a some string value. undefined2.34\ns2.replace(/[0-9]/, undefined);: result = This is a some string value. undefined2.34\ns1.replace(/[0-9]/, null);: result = This is a some string value. null2.34\ns2.replace(/[0-9]/, null);: result = This is a some string value. null2.34\nf0\ns1.replace(/[0-9]/, f0);: result = This is a some string value. f02.34\nf0\ns2.replace(/[0-9]/, f0);: result = This is a some string value. f02.34\nf1 x: 1\ns1.replace(/[0-9]/, f1);: result = This is a some string value. f12.34\nf1 x: 1\ns2.replace(/[0-9]/, f1);: result = This is a some string value. f12.34\nf2 x: 1 y: 29\ns1.replace(/[0-9]/, f2);: result = This is a some string value. f22.34\nf2 x: 1 y: 29\ns2.replace(/[0-9]/, f2);: result = This is a some string value. f22.34\nf3 x: 1 y: 29 z: This is a some string value. 12.34\nhis is a some string value. \ns1.replace(/[0-9]/, f3);: result = This is a some string value. f32.34\nf3 x: 1 y: 29 z: This is a some string value. 12.34\nhis is a some string value. \ns2.replace(/[0-9]/, f3);: result = This is a some string value. f32.34\ns1.replace(/[0-9]+/, \"any\");: result = This is a some string value. any.34\ns2.replace(/[0-9]+/, \"any\");: result = This is a some string value. any.34\ns1.replace(/[0-9]+/, \"\");: result = This is a some string value. .34\ns2.replace(/[0-9]+/, \"\");: result = This is a some string value. .34\ns1.replace(/[0-9]+/, undefined);: result = This is a some string value. undefined.34\ns2.replace(/[0-9]+/, undefined);: result = This is a some string value. undefined.34\ns1.replace(/[0-9]+/, null);: result = This is a some string value. null.34\ns2.replace(/[0-9]+/, null);: result = This is a some string value. null.34\nf0\ns1.replace(/[0-9]+/, f0);: result = This is a some string value. f0.34\nf0\ns2.replace(/[0-9]+/, f0);: result = This is a some string value. f0.34\nf1 x: 12\ns1.replace(/[0-9]+/, f1);: result = This is a some string value. f1.34\nf1 x: 12\ns2.replace(/[0-9]+/, f1);: result = This is a some string value. f1.34\nf2 x: 12 y: 29\ns1.replace(/[0-9]+/, f2);: result = This is a some string value. f2.34\nf2 x: 12 y: 29\ns2.replace(/[0-9]+/, f2);: result = This is a some string value. f2.34\nf3 x: 12 y: 29 z: This is a some string value. 12.34\nis is a some string value. \ns1.replace(/[0-9]+/, f3);: result = This is a some string value. f3.34\nf3 x: 12 y: 29 z: This is a some string value. 12.34\nis is a some string value. \ns2.replace(/[0-9]+/, f3);: result = This is a some string value. f3.34\ns1.replace(/[0-9]+/g, \"any\");: result = This is a some string value. any.any\ns2.replace(/[0-9]+/g, \"any\");: result = This is a some string value. any.any\ns1.replace(/[0-9]+/g, \"\");: result = This is a some string value. .\ns2.replace(/[0-9]+/g, \"\");: result = This is a some string value. .\ns1.replace(/[0-9]+/g, undefined);: result = This is a some string value. undefined.undefined\ns2.replace(/[0-9]+/g, undefined);: result = This is a some string value. undefined.undefined\ns1.replace(/[0-9]+/g, null);: result = This is a some string value. null.null\ns2.replace(/[0-9]+/g, null);: result = This is a some string value. null.null\nf0\nf0\ns1.replace(/[0-9]+/g, f0);: result = This is a some string value. f0.f0\nf0\nf0\ns2.replace(/[0-9]+/g, f0);: result = This is a some string value. f0.f0\nf1 x: 12\nf1 x: 34\ns1.replace(/[0-9]+/g, f1);: result = This is a some string value. f1.f1\nf1 x: 12\nf1 x: 34\ns2.replace(/[0-9]+/g, f1);: result = This is a some string value. f1.f1\nf2 x: 12 y: 29\nf2 x: 34 y: 32\ns1.replace(/[0-9]+/g, f2);: result = This is a some string value. f2.f2\nf2 x: 12 y: 29\nf2 x: 34 y: 32\ns2.replace(/[0-9]+/g, f2);: result = This is a some string value. f2.f2\nf3 x: 12 y: 29 z: This is a some string value. 12.34\nis is a some string value. \nf3 x: 34 y: 32 z: This is a some string value. 12.34\nis is a some string value. 12.\ns1.replace(/[0-9]+/g, f3);: result = This is a some string value. f3.f3\nf3 x: 12 y: 29 z: This is a some string value. 12.34\nis is a some string value. \nf3 x: 34 y: 32 z: This is a some string value. 12.34\nis is a some string value. 12.\ns2.replace(/[0-9]+/g, f3);: result = This is a some string value. f3.f3\ns1.replace(undefined, \"any\");: result = This is a some string value. 12.34\ns2.replace(undefined, \"any\");: result = This is a some string value. 12.34\ns1.replace(undefined, \"\");: result = This is a some string value. 12.34\ns2.replace(undefined, \"\");: result = This is a some string value. 12.34\ns1.replace(undefined, undefined);: result = This is a some string value. 12.34\ns2.replace(undefined, undefined);: result = This is a some string value. 12.34\ns1.replace(undefined, null);: result = This is a some string value. 12.34\ns2.replace(undefined, null);: result = This is a some string value. 12.34\ns1.replace(undefined, f0);: result = This is a some string value. 12.34\ns2.replace(undefined, f0);: result = This is a some string value. 12.34\ns1.replace(undefined, f1);: result = This is a some string value. 12.34\ns2.replace(undefined, f1);: result = This is a some string value. 12.34\ns1.replace(undefined, f2);: result = This is a some string value. 12.34\ns2.replace(undefined, f2);: result = This is a some string value. 12.34\ns1.replace(undefined, f3);: result = This is a some string value. 12.34\ns2.replace(undefined, f3);: result = This is a some string value. 12.34\ns1.replace(null, \"any\");: result = This is a some string value. 12.34\ns2.replace(null, \"any\");: result = This is a some string value. 12.34\ns1.replace(null, \"\");: result = This is a some string value. 12.34\ns2.replace(null, \"\");: result = This is a some string value. 12.34\ns1.replace(null, undefined);: result = This is a some string value. 12.34\ns2.replace(null, undefined);: result = This is a some string value. 12.34\ns1.replace(null, null);: result = This is a some string value. 12.34\ns2.replace(null, null);: result = This is a some string value. 12.34\ns1.replace(null, f0);: result = This is a some string value. 12.34\ns2.replace(null, f0);: result = This is a some string value. 12.34\ns1.replace(null, f1);: result = This is a some string value. 12.34\ns2.replace(null, f1);: result = This is a some string value. 12.34\ns1.replace(null, f2);: result = This is a some string value. 12.34\ns2.replace(null, f2);: result = This is a some string value. 12.34\ns1.replace(null, f3);: result = This is a some string value. 12.34\ns2.replace(null, f3);: result = This is a some string value. 12.34\ntrue\n");
