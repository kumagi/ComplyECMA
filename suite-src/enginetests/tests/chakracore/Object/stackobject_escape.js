/*---
description: chakracore Object/stackobject_escape.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------


var leak;
var c = 0;
function Ctor()
{
    this.b = 2;
    this.a = c + c;
}

function test1()
{
    var a = new Ctor();
    return a + a;
}

WScript.Echo(test1());
WScript.Echo(test1());
Ctor.prototype.valueOf = function() { leak = this; return 40; }

WScript.Echo(test1());
WScript.Echo(leak.a);
WScript.Echo(leak.b);


function test2()
{
    var a = new Ctor();
    var f = a.a;
    var g = a.b;
    return f + g + a.a;
}


WScript.Echo(test2());
WScript.Echo(test2());
Object.defineProperty(Ctor.prototype, "b", { get: function() {  WScript.Echo("get"); return 3; }, set: function() { leak = this; WScript.Echo("set");} });
WScript.Echo(test2());

WScript.Echo(leak.a);
WScript.Echo(leak.b);




function test3()
{
    var a = [ 1 ];
    a[1] = 2; 
    return a[0] + a[1];
}


WScript.Echo(test3());
WScript.Echo(test3());
Object.defineProperty(Array.prototype, "1" , { get: function() { WScript.Echo("get"); return 4; }, set: function() { leak = this; WScript.Echo("set"); }});
WScript.Echo(test3());

WScript.Echo(leak[0]);
WScript.Echo(leak[1]);

;__ce.end("[object Object][object Object]\n[object Object][object Object]\n80\n0\n2\n2\n2\nset\nget\n3\n0\nget\n3\n3\n3\nset\nget\n5\n1\nget\n4\n");
