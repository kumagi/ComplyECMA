/*---
description: chakracore es5/InsufficientArguments.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

function write(msg) { WScript.Echo(msg); }

function Getter() { write("GETTER"); return "GetterValue"; }

function SafeCall(f)
{
  try
  {
    f();
  }
  catch (e)
  {
    write(e.name);
  }
}

// Object.getOwnPropertyDescriptor
write("Test 1");
SafeCall(function() { Object.getOwnPropertyDescriptor(); });

write("Test 2");
SafeCall(function() { write(Object.getOwnPropertyDescriptor({})); });

write("Test 3");
SafeCall(function() { write(Object.getOwnPropertyDescriptor({'undefined':4}).value); });

// Object.defineProperty
write("Test 4");
SafeCall(function() { Object.defineProperty(); });

write("Test 5");
SafeCall(function() { Object.defineProperty({}); });

write("Test 6");
SafeCall(function() { Object.defineProperty({}, 'foo'); });

write("Test 7");
SafeCall(function() { Object.defineProperty({},
                                            { toString : function() { throw {name:'MyError'}; } });
                    });
write("Test 8");
SafeCall(function() { var obj = {};
                      Object.defineProperty(obj, undefined, { value:4, writable:true });
                      write(obj['undefined']);
                    });

// Object.defineProperties
write("Test 9");
SafeCall(function() { Object.defineProperties(); });

write("Test 10");
SafeCall(function() { Object.defineProperties({}); });

// Array.prototype methods
var obj = {};
Object.defineProperty(obj, "length", { get:Getter, configurable:true });

write("Test 11");
SafeCall(function() { Array.prototype.every.call(obj); });

write("Test 12");
SafeCall(function() { Array.prototype.some.call(obj); });

write("Test 13");
SafeCall(function() { Array.prototype.forEach.call(obj); });

write("Test 14");
SafeCall(function() { Array.prototype.map.call(obj); });

write("Test 15");
SafeCall(function() { Array.prototype.filter.call(obj); });

write("Test 16");
SafeCall(function() { Array.prototype.reduce.call(obj); });

write("Test 17");
SafeCall(function() { Array.prototype.reduceRight.call(obj); });

;__ce.end("Test 1\nTypeError\nTest 2\nundefined\nTest 3\n4\nTest 4\nTypeError\nTest 5\nTypeError\nTest 6\nTypeError\nTest 7\nMyError\nTest 8\n4\nTest 9\nTypeError\nTest 10\nTypeError\nTest 11\nGETTER\nTypeError\nTest 12\nGETTER\nTypeError\nTest 13\nGETTER\nTypeError\nTest 14\nGETTER\nTypeError\nTest 15\nGETTER\nTypeError\nTest 16\nGETTER\nTypeError\nTest 17\nGETTER\nTypeError\n");
