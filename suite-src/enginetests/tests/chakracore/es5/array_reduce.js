/*---
description: chakracore es5/array_reduce.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

function returnSum(w,x,y,z)
{
    WScript.Echo("accumulator:" + w + " value:"+ x + " index:" + y + " Object:" + z);
    return w + x;
}

function returnSquare(w,x,y,z)
{
    WScript.Echo("accumulator:" + w + " value:"+ x + " index:" + y + " Object:" + z);
    return w + x * x;
}

function returnStringSquare(w,x,y,z)
{
    WScript.Echo("accumulator:" + w + " value:"+ x + " index:" + y + " Object:" + z);
    return w + x + x;
}

function returnRandom(w,x,y,z)
{
    WScript.Echo("accumulator:" + w + " value:"+ x + " index:" + y + " Object:" + z);
    return w + x + y;
}

Array.prototype[6] = 20;

var x = [1,2,3,4,5];
var y = x.reduce(returnSum,0);
WScript.Echo(y);

x = [10,20,30,40,50];
y = x.reduce(returnSquare, 0);
WScript.Echo(y);

x = [10,20,30,40,50];
y = x.reduce(returnRandom);
WScript.Echo(y);

x = {0: "abc", 1: "def", 2: "xyz"}
x.length = 3;

y = Array.prototype.reduce.call(x, returnSum, "" );
WScript.Echo(y);

y = Array.prototype.reduce.call(x, returnStringSquare, "");
WScript.Echo(y);

y = Array.prototype.reduce.call(x, returnRandom, "");
WScript.Echo(y);

x = [10,20,30,40,50];
x[8] = 10;
y = x.reduce(returnSum, 30);
WScript.Echo(y);

;__ce.end("accumulator:0 value:1 index:0 Object:1,2,3,4,5\naccumulator:1 value:2 index:1 Object:1,2,3,4,5\naccumulator:3 value:3 index:2 Object:1,2,3,4,5\naccumulator:6 value:4 index:3 Object:1,2,3,4,5\naccumulator:10 value:5 index:4 Object:1,2,3,4,5\n15\naccumulator:0 value:10 index:0 Object:10,20,30,40,50\naccumulator:100 value:20 index:1 Object:10,20,30,40,50\naccumulator:500 value:30 index:2 Object:10,20,30,40,50\naccumulator:1400 value:40 index:3 Object:10,20,30,40,50\naccumulator:3000 value:50 index:4 Object:10,20,30,40,50\n5500\naccumulator:10 value:20 index:1 Object:10,20,30,40,50\naccumulator:31 value:30 index:2 Object:10,20,30,40,50\naccumulator:63 value:40 index:3 Object:10,20,30,40,50\naccumulator:106 value:50 index:4 Object:10,20,30,40,50\n160\naccumulator: value:abc index:0 Object:[object Object]\naccumulator:abc value:def index:1 Object:[object Object]\naccumulator:abcdef value:xyz index:2 Object:[object Object]\nabcdefxyz\naccumulator: value:abc index:0 Object:[object Object]\naccumulator:abcabc value:def index:1 Object:[object Object]\naccumulator:abcabcdefdef value:xyz index:2 Object:[object Object]\nabcabcdefdefxyzxyz\naccumulator: value:abc index:0 Object:[object Object]\naccumulator:abc0 value:def index:1 Object:[object Object]\naccumulator:abc0def1 value:xyz index:2 Object:[object Object]\nabc0def1xyz2\naccumulator:30 value:10 index:0 Object:10,20,30,40,50,,20,,10\naccumulator:40 value:20 index:1 Object:10,20,30,40,50,,20,,10\naccumulator:60 value:30 index:2 Object:10,20,30,40,50,,20,,10\naccumulator:90 value:40 index:3 Object:10,20,30,40,50,,20,,10\naccumulator:130 value:50 index:4 Object:10,20,30,40,50,,20,,10\naccumulator:180 value:20 index:6 Object:10,20,30,40,50,,20,,10\naccumulator:200 value:10 index:8 Object:10,20,30,40,50,,20,,10\n210\n");
