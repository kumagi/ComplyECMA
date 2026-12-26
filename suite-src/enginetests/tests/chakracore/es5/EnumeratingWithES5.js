/*---
description: chakracore es5/EnumeratingWithES5.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

var propName = "d";
var propValue = "dvalue";

function CreateSimpleTypeHandlerObject()
{
  var obj = Object.create(null);
  obj[propName] = propValue;
  return obj;
}

function CreateSimpleDictionaryTypeHandlerObject()
{
  var obj = {};
  obj[propName] = propValue;
  return obj;
}

function CreateDictionaryTypeHandlerObject()
{
  var obj = {};
  Object.defineProperty(obj, propName,
    {
      get : function() {},
      configurable : true,
      enumerable : true
    });

  delete obj[propName];
  obj[propName] = propValue;
  return obj;
}

function TestNonWritable(o)
{
  var beforeTestValue = null;
  var value = 1;
  value = TestEnumerations(o, beforeTestValue, value);

  SetWritable(o, propName, false);
  value = TestEnumerations(o, beforeTestValue, value);

  SetWritable(o, propName, true);
  value = TestEnumerations(o, beforeTestValue, value);

  WScript.Echo("Changing writability during enumeration...");
  beforeTestValue = function(o, i, value)
  {
    SetWritable(o, propName, false);
    return value;
  };
  value = TestEnumerations(o, beforeTestValue, value);

  beforeTestValue = function(o, i, value)
  {
    SetWritable(o, propName, true);
    return value;
  };
  value = TestEnumerations(o, beforeTestValue, value);

  WScript.Echo("Freezing object");
  Object.freeze(o);
  beforeTestValue = null;
  value = TestEnumerations(o, beforeTestValue, value);
}

function TestAccessors()
{
  var o = { a:"aValue" };
  DefineAccessor(o, 'b',
    function() { return "GETTER FOR b"; },
    function(v) { WScript.Echo("SETTER FOR b"); }
  );
  o.c = "cValue";  // to be deleted
  o.d = "dValue";

  // Throw in a non-enumerable property
  Object.defineProperty(o, 'e',
    {
      value : "eValue",
      configurable : true,
      writable : true,
      enumerable : false
    });
  DefineAccessor(o, 'f',
    function() { return "GETTER FOR f"; },
    function(v) { WScript.Echo("SETTER FOR f"); }
  );
  o.g = "gValue";

  delete o.c;

  var value = 1;
  var beforeTestValue = null;
  value = TestEnumerations(o, beforeTestValue, value);

  DefineAccessor(o, propName);  
  value = TestEnumerations(o, beforeTestValue, value);

  DefineDataProperty(o, propName, value++);
  value = TestEnumerations(o, beforeTestValue, value);

  WScript.Echo("Defining accessor property during enumeration...");
  beforeTestValue = function(o, i, value)
  {
    if (i === propName) DefineAccessor(o, propName);
    return value;
  };

  value = TestEnumerations(o, beforeTestValue, value);

  WScript.Echo("Defining data property during enumeration...");
  beforeTestValue = function(o, i, value)
  {
    if (i === propName) DefineDataProperty(o, propName, value);
    return value + 1;
  };
  value = TestEnumerations(o, beforeTestValue, value);
}

function SetWritable(o, p, v)
{
  WScript.Echo("Setting writability of " + p + " to " + v);
  Object.defineProperty(o, p, { writable : v });
}

function DefineAccessor(o, p, getter, setter)
{
  if (!getter) getter = function() { return "GETTER"; };
  if (!setter) setter = function(v) { WScript.Echo("SETTER"); }
  WScript.Echo("Defining accessors for " + p);
  Object.defineProperty(o, p,
    {
      get : getter,
      set : setter,
      configurable : true,
      enumerable : true
    });
}

function DefineDataProperty(o, p, v)
{
  WScript.Echo("Defining data property " + p + " with value " + v);
  Object.defineProperty(o, p,
    {
      value : v,
      writable : true,
      configurable : true,
      enumerable : true
    });  
}

function TestEnumerations(o, beforeTestValue, value)
{
  WScript.Echo("Testing for-in enumeration");
  for (var i in o)
  {
    if (beforeTestValue) value = beforeTestValue(o, i, value);
    TestValue(o, i, value++);
  }

  WScript.Echo("Testing getOwnPropertyNames enumeration");
  var names = Object.getOwnPropertyNames(o);
  for (var i = 0; i < names.length; i++)
  {
    if (beforeTestValue) value = beforeTestValue(o, i, value);
    TestValue(o, names[i], value++);
  }

  return value;
}

function TestValue(o, i, value)
{
  WScript.Echo(i + ": " + o[i]);
  WScript.Echo("Setting value to " + value);
  o[i] = value;
  WScript.Echo(i + ": " + o[i]);
}

WScript.Echo("Test 1: Non-writable, simple type handler");
TestNonWritable(CreateSimpleTypeHandlerObject());

WScript.Echo("");
WScript.Echo("Test 2: Non-writable, simple dictionary type handler");
TestNonWritable(CreateSimpleDictionaryTypeHandlerObject());

WScript.Echo("");
WScript.Echo("Test 3: Non-writable, dictionary type handler");
TestNonWritable(CreateDictionaryTypeHandlerObject());

WScript.Echo("");
WScript.Echo("Test 4: Accessors");
TestAccessors();

;__ce.end("Test 1: Non-writable, simple type handler\nTesting for-in enumeration\nd: dvalue\nSetting value to 1\nd: 1\nTesting getOwnPropertyNames enumeration\nd: 1\nSetting value to 2\nd: 2\nSetting writability of d to false\nTesting for-in enumeration\nd: 2\nSetting value to 3\nd: 2\nTesting getOwnPropertyNames enumeration\nd: 2\nSetting value to 4\nd: 2\nSetting writability of d to true\nTesting for-in enumeration\nd: 2\nSetting value to 5\nd: 5\nTesting getOwnPropertyNames enumeration\nd: 5\nSetting value to 6\nd: 6\nChanging writability during enumeration...\nTesting for-in enumeration\nSetting writability of d to false\nd: 6\nSetting value to 7\nd: 6\nTesting getOwnPropertyNames enumeration\nSetting writability of d to false\nd: 6\nSetting value to 8\nd: 6\nTesting for-in enumeration\nSetting writability of d to true\nd: 6\nSetting value to 9\nd: 9\nTesting getOwnPropertyNames enumeration\nSetting writability of d to true\nd: 9\nSetting value to 10\nd: 10\nFreezing object\nTesting for-in enumeration\nd: 10\nSetting value to 11\nd: 10\nTesting getOwnPropertyNames enumeration\nd: 10\nSetting value to 12\nd: 10\n\nTest 2: Non-writable, simple dictionary type handler\nTesting for-in enumeration\nd: dvalue\nSetting value to 1\nd: 1\nTesting getOwnPropertyNames enumeration\nd: 1\nSetting value to 2\nd: 2\nSetting writability of d to false\nTesting for-in enumeration\nd: 2\nSetting value to 3\nd: 2\nTesting getOwnPropertyNames enumeration\nd: 2\nSetting value to 4\nd: 2\nSetting writability of d to true\nTesting for-in enumeration\nd: 2\nSetting value to 5\nd: 5\nTesting getOwnPropertyNames enumeration\nd: 5\nSetting value to 6\nd: 6\nChanging writability during enumeration...\nTesting for-in enumeration\nSetting writability of d to false\nd: 6\nSetting value to 7\nd: 6\nTesting getOwnPropertyNames enumeration\nSetting writability of d to false\nd: 6\nSetting value to 8\nd: 6\nTesting for-in enumeration\nSetting writability of d to true\nd: 6\nSetting value to 9\nd: 9\nTesting getOwnPropertyNames enumeration\nSetting writability of d to true\nd: 9\nSetting value to 10\nd: 10\nFreezing object\nTesting for-in enumeration\nd: 10\nSetting value to 11\nd: 10\nTesting getOwnPropertyNames enumeration\nd: 10\nSetting value to 12\nd: 10\n\nTest 3: Non-writable, dictionary type handler\nTesting for-in enumeration\nd: dvalue\nSetting value to 1\nd: 1\nTesting getOwnPropertyNames enumeration\nd: 1\nSetting value to 2\nd: 2\nSetting writability of d to false\nTesting for-in enumeration\nd: 2\nSetting value to 3\nd: 2\nTesting getOwnPropertyNames enumeration\nd: 2\nSetting value to 4\nd: 2\nSetting writability of d to true\nTesting for-in enumeration\nd: 2\nSetting value to 5\nd: 5\nTesting getOwnPropertyNames enumeration\nd: 5\nSetting value to 6\nd: 6\nChanging writability during enumeration...\nTesting for-in enumeration\nSetting writability of d to false\nd: 6\nSetting value to 7\nd: 6\nTesting getOwnPropertyNames enumeration\nSetting writability of d to false\nd: 6\nSetting value to 8\nd: 6\nTesting for-in enumeration\nSetting writability of d to true\nd: 6\nSetting value to 9\nd: 9\nTesting getOwnPropertyNames enumeration\nSetting writability of d to true\nd: 9\nSetting value to 10\nd: 10\nFreezing object\nTesting for-in enumeration\nd: 10\nSetting value to 11\nd: 10\nTesting getOwnPropertyNames enumeration\nd: 10\nSetting value to 12\nd: 10\n\nTest 4: Accessors\nDefining accessors for b\nDefining accessors for f\nTesting for-in enumeration\na: aValue\nSetting value to 1\na: 1\nb: GETTER FOR b\nSetting value to 2\nSETTER FOR b\nb: GETTER FOR b\nd: dValue\nSetting value to 3\nd: 3\nf: GETTER FOR f\nSetting value to 4\nSETTER FOR f\nf: GETTER FOR f\ng: gValue\nSetting value to 5\ng: 5\nTesting getOwnPropertyNames enumeration\na: 1\nSetting value to 6\na: 6\nb: GETTER FOR b\nSetting value to 7\nSETTER FOR b\nb: GETTER FOR b\nd: 3\nSetting value to 8\nd: 8\ne: eValue\nSetting value to 9\ne: 9\nf: GETTER FOR f\nSetting value to 10\nSETTER FOR f\nf: GETTER FOR f\ng: 5\nSetting value to 11\ng: 11\nDefining accessors for d\nTesting for-in enumeration\na: 6\nSetting value to 12\na: 12\nb: GETTER FOR b\nSetting value to 13\nSETTER FOR b\nb: GETTER FOR b\nd: GETTER\nSetting value to 14\nSETTER\nd: GETTER\nf: GETTER FOR f\nSetting value to 15\nSETTER FOR f\nf: GETTER FOR f\ng: 11\nSetting value to 16\ng: 16\nTesting getOwnPropertyNames enumeration\na: 12\nSetting value to 17\na: 17\nb: GETTER FOR b\nSetting value to 18\nSETTER FOR b\nb: GETTER FOR b\nd: GETTER\nSetting value to 19\nSETTER\nd: GETTER\ne: 9\nSetting value to 20\ne: 20\nf: GETTER FOR f\nSetting value to 21\nSETTER FOR f\nf: GETTER FOR f\ng: 16\nSetting value to 22\ng: 22\nDefining data property d with value 23\nTesting for-in enumeration\na: 17\nSetting value to 24\na: 24\nb: GETTER FOR b\nSetting value to 25\nSETTER FOR b\nb: GETTER FOR b\nd: 23\nSetting value to 26\nd: 26\nf: GETTER FOR f\nSetting value to 27\nSETTER FOR f\nf: GETTER FOR f\ng: 22\nSetting value to 28\ng: 28\nTesting getOwnPropertyNames enumeration\na: 24\nSetting value to 29\na: 29\nb: GETTER FOR b\nSetting value to 30\nSETTER FOR b\nb: GETTER FOR b\nd: 26\nSetting value to 31\nd: 31\ne: 20\nSetting value to 32\ne: 32\nf: GETTER FOR f\nSetting value to 33\nSETTER FOR f\nf: GETTER FOR f\ng: 28\nSetting value to 34\ng: 34\nDefining accessor property during enumeration...\nTesting for-in enumeration\na: 29\nSetting value to 35\na: 35\nb: GETTER FOR b\nSetting value to 36\nSETTER FOR b\nb: GETTER FOR b\nDefining accessors for d\nd: GETTER\nSetting value to 37\nSETTER\nd: GETTER\nf: GETTER FOR f\nSetting value to 38\nSETTER FOR f\nf: GETTER FOR f\ng: 34\nSetting value to 39\ng: 39\nTesting getOwnPropertyNames enumeration\na: 35\nSetting value to 40\na: 40\nb: GETTER FOR b\nSetting value to 41\nSETTER FOR b\nb: GETTER FOR b\nd: GETTER\nSetting value to 42\nSETTER\nd: GETTER\ne: 32\nSetting value to 43\ne: 43\nf: GETTER FOR f\nSetting value to 44\nSETTER FOR f\nf: GETTER FOR f\ng: 39\nSetting value to 45\ng: 45\nDefining data property during enumeration...\nTesting for-in enumeration\na: 40\nSetting value to 47\na: 47\nb: GETTER FOR b\nSetting value to 49\nSETTER FOR b\nb: GETTER FOR b\nDefining data property d with value 50\nd: 50\nSetting value to 51\nd: 51\nf: GETTER FOR f\nSetting value to 53\nSETTER FOR f\nf: GETTER FOR f\ng: 45\nSetting value to 55\ng: 55\nTesting getOwnPropertyNames enumeration\na: 47\nSetting value to 57\na: 57\nb: GETTER FOR b\nSetting value to 59\nSETTER FOR b\nb: GETTER FOR b\nd: 51\nSetting value to 61\nd: 61\ne: 43\nSetting value to 63\ne: 63\nf: GETTER FOR f\nSetting value to 65\nSETTER FOR f\nf: GETTER FOR f\ng: 55\nSetting value to 67\ng: 67\n");
