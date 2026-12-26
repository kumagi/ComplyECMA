/*---
description: chakracore Function/call1.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

function write(v) { WScript.Echo("" + v); }

function safeCall(func)
{
    try
    {
        return func();
    }
    catch (ex)
    {
        write(ex.name + " (" + ex.number + "): " + ex.message);
    }
}

var x = "global.x";
var o = { x : "object.x" }

function foo(a) {
    write("In foo: " + a + ". this.x: " + this.x);
}

foo(1);
safeCall(function() { foo(1); eval('foo(1) = true;'); });
//foo.call(this, 2);
foo.call(o, 3);

var a = new Array();

for (var i=0; i<10; i++) {
    a[i] = i * i + 1;
}

write(Array.prototype.concat.call(a));

;__ce.end("In foo: 1. this.x: global.x\nIn foo: 1. this.x: global.x\nReferenceError (-2146823280): Invalid left-hand side in assignment\nIn foo: 3. this.x: object.x\n1,2,5,10,17,26,37,50,65,82\n");
