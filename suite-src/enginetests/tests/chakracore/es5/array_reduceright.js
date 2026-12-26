/*---
description: chakracore es5/array_reduceright.js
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
var y = x.reduceRight(returnSum,0);
WScript.Echo(y);

x = [10,20,30,40,50];
y = x.reduceRight(returnSquare, 0);
WScript.Echo(y);

x = [10,20,30,40,50];
y = x.reduceRight(returnRandom);
WScript.Echo(y);

x = {0: "abc", 1: "def", 2: "xyz"}
x.length = 3;

y = Array.prototype.reduceRight.call(x, returnSum, "" );
WScript.Echo(y);

y = Array.prototype.reduceRight.call(x, returnStringSquare, "");
WScript.Echo(y);

y = Array.prototype.reduceRight.call(x, returnRandom, "");
WScript.Echo(y);

x = [10,20,30,40,50];
x[8] = 10;
y = x.reduceRight(returnSum, 30);
WScript.Echo(y);

;__ce.end("accumulator:0 value:5 index:4 Object:1,2,3,4,5\naccumulator:5 value:4 index:3 Object:1,2,3,4,5\naccumulator:9 value:3 index:2 Object:1,2,3,4,5\naccumulator:12 value:2 index:1 Object:1,2,3,4,5\naccumulator:14 value:1 index:0 Object:1,2,3,4,5\n15\naccumulator:0 value:50 index:4 Object:10,20,30,40,50\naccumulator:2500 value:40 index:3 Object:10,20,30,40,50\naccumulator:4100 value:30 index:2 Object:10,20,30,40,50\naccumulator:5000 value:20 index:1 Object:10,20,30,40,50\naccumulator:5400 value:10 index:0 Object:10,20,30,40,50\n5500\naccumulator:50 value:40 index:3 Object:10,20,30,40,50\naccumulator:93 value:30 index:2 Object:10,20,30,40,50\naccumulator:125 value:20 index:1 Object:10,20,30,40,50\naccumulator:146 value:10 index:0 Object:10,20,30,40,50\n156\naccumulator: value:xyz index:2 Object:[object Object]\naccumulator:xyz value:def index:1 Object:[object Object]\naccumulator:xyzdef value:abc index:0 Object:[object Object]\nxyzdefabc\naccumulator: value:xyz index:2 Object:[object Object]\naccumulator:xyzxyz value:def index:1 Object:[object Object]\naccumulator:xyzxyzdefdef value:abc index:0 Object:[object Object]\nxyzxyzdefdefabcabc\naccumulator: value:xyz index:2 Object:[object Object]\naccumulator:xyz2 value:def index:1 Object:[object Object]\naccumulator:xyz2def1 value:abc index:0 Object:[object Object]\nxyz2def1abc0\naccumulator:30 value:10 index:8 Object:10,20,30,40,50,,20,,10\naccumulator:40 value:20 index:6 Object:10,20,30,40,50,,20,,10\naccumulator:60 value:50 index:4 Object:10,20,30,40,50,,20,,10\naccumulator:110 value:40 index:3 Object:10,20,30,40,50,,20,,10\naccumulator:150 value:30 index:2 Object:10,20,30,40,50,,20,,10\naccumulator:180 value:20 index:1 Object:10,20,30,40,50,,20,,10\naccumulator:200 value:10 index:0 Object:10,20,30,40,50,,20,,10\n210\n");
