/*---
description: chakracore Array/nativeArrayPushInlining.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

var GiantPrintArray = [];

function test0()
{
   GiantPrintArray.push(3.2);
   GiantPrintArray.push(true);
}

test0();
//Profiled as NativeFloatArray
test0();

for(var i =0;i<GiantPrintArray.length;i++){
 WScript.Echo(GiantPrintArray[i]);
 };

function test1()
{
    var ary;
    GiantPrintArray.push(2);
    GiantPrintArray.push(ary);
}

test1();
//Profiled as NativeIntArray
test1();

for(var i =0;i<GiantPrintArray.length;i++){
 WScript.Echo(GiantPrintArray[i]);
 };

function test2(a)
{
    GiantPrintArray.push(a);
}

var GiantPrintArray = [1.1];
test2(1);
//Profiled as NativeFloatArray
var ary;
test2(ary);

for(var i =0;i<GiantPrintArray.length;i++){
 WScript.Echo(GiantPrintArray[i]);
 };

function test3()
{
        GiantPrintArray = [{}];
        GiantPrintArray.push(7);

}

test3();
//Profiled as Var Array
test3();

for(var i =0;i<GiantPrintArray.length;i++){
 WScript.Echo(GiantPrintArray[i]);
 };

;__ce.end("3.2\ntrue\n3.2\ntrue\n3.2\ntrue\n3.2\ntrue\n2\nundefined\n2\nundefined\n1.1\n1\nundefined\n[object Object]\n7\n");
