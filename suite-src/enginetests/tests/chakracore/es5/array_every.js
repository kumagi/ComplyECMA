/*---
description: chakracore es5/array_every.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

function returnTrue(x,y,z)
{
    WScript.Echo("value:"+ x + " index:" + y + " Object:" + z);
    return true;
}

function returnFalse(x,y,z)
{
    WScript.Echo("value:"+ x + " index:" + y + " Object:" + z);
    return false;
}

function returnRandom(x,y,z)
{
    WScript.Echo("value:"+ x + " index:" + y + " Object:" + z);
    return y!=1;
}

Array.prototype[6] = 20;

var x = [1,2,3,4,5];
var y = x.every(returnTrue,this);
WScript.Echo(y);

x = [10,20,30,40,50];
y = x.every(returnFalse, this);
WScript.Echo(y);

x = [10,20,30,40,50];
y = x.every(returnRandom, this);
WScript.Echo(y);

x = {0: "abc", 1: "def", 2: "xyz"}
x.length = 3;

y = Array.prototype.every.call(x, returnTrue,this);
WScript.Echo(y);

y = Array.prototype.every.call(x, returnFalse,this);
WScript.Echo(y);

y = Array.prototype.every.call(x, returnRandom, this);
WScript.Echo(y);

x = [10,20,30,40,50];
x[8] = 10;
y = x.every(returnTrue, this);
WScript.Echo(y);

;__ce.end("value:1 index:0 Object:1,2,3,4,5\nvalue:2 index:1 Object:1,2,3,4,5\nvalue:3 index:2 Object:1,2,3,4,5\nvalue:4 index:3 Object:1,2,3,4,5\nvalue:5 index:4 Object:1,2,3,4,5\ntrue\nvalue:10 index:0 Object:10,20,30,40,50\nfalse\nvalue:10 index:0 Object:10,20,30,40,50\nvalue:20 index:1 Object:10,20,30,40,50\nfalse\nvalue:abc index:0 Object:[object Object]\nvalue:def index:1 Object:[object Object]\nvalue:xyz index:2 Object:[object Object]\ntrue\nvalue:abc index:0 Object:[object Object]\nfalse\nvalue:abc index:0 Object:[object Object]\nvalue:def index:1 Object:[object Object]\nfalse\nvalue:10 index:0 Object:10,20,30,40,50,,20,,10\nvalue:20 index:1 Object:10,20,30,40,50,,20,,10\nvalue:30 index:2 Object:10,20,30,40,50,,20,,10\nvalue:40 index:3 Object:10,20,30,40,50,,20,,10\nvalue:50 index:4 Object:10,20,30,40,50,,20,,10\nvalue:20 index:6 Object:10,20,30,40,50,,20,,10\nvalue:10 index:8 Object:10,20,30,40,50,,20,,10\ntrue\n");
