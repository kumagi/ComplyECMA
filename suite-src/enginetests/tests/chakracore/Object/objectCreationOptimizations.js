/*---
description: chakracore Object/objectCreationOptimizations.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

// Constructor providers
var nonNumeric = function()
{
  return function()
  {
    this.a = 1;
    this.b = 2;
    this.c = 3;
  };
}
nonNumeric.myName = "Non-numeric";
nonNumeric.prop = 'b';

var numeric = function()
{
  return function()
  {
    this.a = 1;
    this[9] = 2;
    this.c = 3;
  };
}
numeric.myName = "Numeric";
numeric.prop = '9';

var ctorProviders = [ nonNumeric, numeric ];

// Property definers
var doNothing = function(obj, prop) {}
doNothing.myName = "No-op";

var defineAccessor = function(obj, prop)
{
  Object.defineProperty(obj, prop,
    {
      set:function(v) { WScript.Echo("SETTER: " + v); },
      get:function() { WScript.Echo("GETTER"); return "GETTERVALUE";}
  });
}
defineAccessor.myName = "Define accessor property";

var defineNonWritable = function(obj, prop)
{
  Object.defineProperty(obj, prop, { value:"NONWRITABLE", writable:false } );
}
defineNonWritable.myName = "Define non-writable property";

var defineWritable = function(obj, prop)
{
  Object.defineProperty(obj, prop, { value:"WRITABLE", writable:true } );
}
defineWritable.myName = "Define writable property";

var definers = [doNothing, defineAccessor, defineNonWritable, defineWritable];

var testId = 1;

for (var i = 0; i < definers.length; i++)
{
  var define = definers[i];
  for (var j = 0; j < ctorProviders.length; j++)
  {
    var provider = ctorProviders[j];
    var ctor = provider();
    WScript.Echo("Test " + testId++ + ": " + provider.myName + ", " + define.myName);
    var o = new ctor();
    print(o, provider.prop);
    define(ctor.prototype, provider.prop);
    o = new ctor();
    print(o, provider.prop);
  }
}

function print(o, prop)
{
  WScript.Echo("a: " + o.a);
  WScript.Echo(prop + ": " + o[prop]);
  WScript.Echo("c: " + o.c);
}

;__ce.end("Test 1: Non-numeric, No-op\na: 1\nb: 2\nc: 3\na: 1\nb: 2\nc: 3\nTest 2: Numeric, No-op\na: 1\n9: 2\nc: 3\na: 1\n9: 2\nc: 3\nTest 3: Non-numeric, Define accessor property\na: 1\nb: 2\nc: 3\nSETTER: 2\na: 1\nGETTER\nb: GETTERVALUE\nc: 3\nTest 4: Numeric, Define accessor property\na: 1\n9: 2\nc: 3\nSETTER: 2\na: 1\nGETTER\n9: GETTERVALUE\nc: 3\nTest 5: Non-numeric, Define non-writable property\na: 1\nb: 2\nc: 3\na: 1\nb: NONWRITABLE\nc: 3\nTest 6: Numeric, Define non-writable property\na: 1\n9: 2\nc: 3\na: 1\n9: NONWRITABLE\nc: 3\nTest 7: Non-numeric, Define writable property\na: 1\nb: 2\nc: 3\na: 1\nb: 2\nc: 3\nTest 8: Numeric, Define writable property\na: 1\n9: 2\nc: 3\na: 1\n9: 2\nc: 3\n");
