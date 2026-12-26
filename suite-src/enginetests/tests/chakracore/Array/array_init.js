/*---
description: chakracore Array/array_init.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

function DumpArray(a)
{
    var undef_start = -1;
    for (var i = 0; i < a.length; i++)
    {
        if (a[i] == undefined)
        {
            if (undef_start == -1)
            {
                undef_start = i;
            }
        }
        else
        {
            if (undef_start != -1)
            {
                WScript.Echo(undef_start + "-" + (i-1) + " = undefined");
                undef_start = -1;
            }
            WScript.Echo(i + " = " + a[i]);
        }
    }
}
DumpArray([]);
DumpArray([ 0 ]);
DumpArray([ 0, 1, 2, 3, 4, 5, 6 ,7 ,8, 9]);
DumpArray([,,,0,,,1,,,2,,,3,,,4,,,5,,,6,,,7,,,8,,,9,,,]);

var s0 = "";
for (var i = 0; i < 100; i++)
{
    s0 += ",,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,";
}
DumpArray(eval("[" + s0 + "1]"));
var s1 = "";
for (var i = 0; i < 30; i++)
{
    s1 += s0;
}
DumpArray(eval("[" + s1 + "1]"));
var s2 = "";
for (var i = 0; i < 10; i++)
{
    s2 += s1;
}
DumpArray(eval("[" + s2 + "1]"));


;__ce.end("0 = 0\n0 = 0\n1 = 1\n2 = 2\n3 = 3\n4 = 4\n5 = 5\n6 = 6\n7 = 7\n8 = 8\n9 = 9\n0-2 = undefined\n3 = 0\n4-5 = undefined\n6 = 1\n7-8 = undefined\n9 = 2\n10-11 = undefined\n12 = 3\n13-14 = undefined\n15 = 4\n16-17 = undefined\n18 = 5\n19-20 = undefined\n21 = 6\n22-23 = undefined\n24 = 7\n25-26 = undefined\n27 = 8\n28-29 = undefined\n30 = 9\n0-9999 = undefined\n10000 = 1\n0-299999 = undefined\n300000 = 1\n0-2999999 = undefined\n3000000 = 1\n");
