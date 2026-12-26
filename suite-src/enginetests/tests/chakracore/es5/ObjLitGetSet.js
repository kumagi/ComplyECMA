/*---
description: chakracore es5/ObjLitGetSet.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

function write(value)
{
    WScript.Echo(value);
}

function RunTest(testCase, testCount)
{
  var testFunction = testCase[0];
  var testScenario = testCase[1];

  testScenario = " (test " + testCount + "): " + testScenario;

  write(testScenario);
  try
  {
    var result = testFunction();
    if (result == true)
    {
    write("PASS");
    }

  }
  catch (e)
  {
    var resultString = "FAILED" + testScenario;
    write(resultString + " :: " + e.message);
  }
}

function RunAllTests(){
  for(var i = 0; i < testList.length; ++i){
    RunTest(testList[i], i + 1);
  }
}

var testList = [

    [Test1,    "Object literal get set property"],
    [Test2,    "Object literal only get or set property"],
    [Test3,    "Object literal multiple set\get property"],
    [Test4,    "Object literal parse error check"],
    [Test5,    "Object literal get set function toString"],
];

// Utility functions
function Verify(expression, actualValue, expectedValue)
{
  if (expectedValue != actualValue)
  {
    write("Failed: Expected " + expression + " = " + expectedValue + ", got " + actualValue);
    return false;
  }
  write("Success: Expected " + expression + " = " + expectedValue + ", got " + actualValue);
  return true;
}

//Tests

write("ES 5 Object Literal grammer");

function Test1(args)
{
   var s1 = "In getter";
   var s2 = "In setter";
   var s3 = "Modified by setter";
   var o = {get foo(){ return s1;},set foo(arg){return s2 = s3}};
   if(!Verify("o.foo getter",o.foo,s1)) return false;
   o.foo=10;
   if(!Verify("o.foo setter",s2,s3)) return false;
   return true;
}

function Test2(args)
{
   var s2 = "In setter";
   var s3 = "Modified by setter";

   var o = {get foo(){ return 20}};
   if(!Verify("o.foo getter",o.foo,20)) return false;

   var b = {set foo(args){ s2=s3;}};
   b.foo = 10;
   if(!Verify("b.foo",s2,s3)) return false;

   return true;
}

function Test3(args)
{
   var o = {get foo(){return this.value;}, set foo(args){this.value = args*2;}, get bar(){return this.value*2;}, set bar(args){ this.value = args*args}};

   o.foo = 2;
   if(!Verify("o.foo get after set",o.foo,4)) return false;
   o.foo = 3;
   if(!Verify("o.foo get after set",o.foo,6)) return false;

   o.bar = 2;
   if(!Verify("o.bar get after set",o.bar,8)) return false;
   o.bar = 3;
   if(!Verify("o.bar get after set",o.bar,18)) return false;

   return true;
}

function Test4()
{
  try
  {
     eval("var a = {get test(args){}};");
     return false;
  }
  catch(ex)
  {
    if(!Verify("get property accessor in object literal must not accept any args", true, ex instanceof SyntaxError)) return false;
  }

  try
  {
     eval("var a = {set test(args1,args2){}};");
     return false;
  }
  catch(ex)
  {
    if(!Verify("set property accessor in object literal must accept only one args", true, ex instanceof SyntaxError)) return false;
  }

  try
  {
     eval("var a = {set test bar(args1){}};");
     return false;
  }
  catch(ex)
  {
    if(!Verify("Throw parse error in multiple property name" , true, ex instanceof SyntaxError)) return false;
  }

  try
  {
      eval("var a = {'set' bar(x) {}};");
      return false;
  }
  catch(ex)
  {
      if(!Verify("invalid syntax if set keyword is a string (then it is just a normal property name)", true, ex instanceof SyntaxError)) return false;
  }

  try
  {
      eval("var a = {'get' bar() {}};");
      return false;
  }
  catch(ex)
  {
      if(!Verify("invalid syntax if get keyword is a string (then it is just a normal property name)", true, ex instanceof SyntaxError)) return false;
  }

  return true;
}

function Test5()
{
    var obj =
    {
        get foo() { return _foo; },
        set foo(value) { _foo = value; }
    };
    var fooDescriptor = Object.getOwnPropertyDescriptor(obj, "foo");

    WScript.Echo("" + fooDescriptor.get);
    WScript.Echo("" + fooDescriptor.set);

    return true;
}

// Note: test for Object literal duplicate set\get property is in the file ObjLitGetSetDuplicate.js.

RunAllTests();


;__ce.end("ES 5 Object Literal grammer\n (test 1): Object literal get set property\nSuccess: Expected o.foo getter = In getter, got In getter\nSuccess: Expected o.foo setter = Modified by setter, got Modified by setter\nPASS\n (test 2): Object literal only get or set property\nSuccess: Expected o.foo getter = 20, got 20\nSuccess: Expected b.foo = Modified by setter, got Modified by setter\nPASS\n (test 3): Object literal multiple setget property\nSuccess: Expected o.foo get after set = 4, got 4\nSuccess: Expected o.foo get after set = 6, got 6\nSuccess: Expected o.bar get after set = 8, got 8\nSuccess: Expected o.bar get after set = 18, got 18\nPASS\n (test 4): Object literal parse error check\nSuccess: Expected get property accessor in object literal must not accept any args = true, got true\nSuccess: Expected set property accessor in object literal must accept only one args = true, got true\nSuccess: Expected Throw parse error in multiple property name = true, got true\nSuccess: Expected invalid syntax if set keyword is a string (then it is just a normal property name) = true, got true\nSuccess: Expected invalid syntax if get keyword is a string (then it is just a normal property name) = true, got true\nPASS\n (test 5): Object literal get set function toString\nget foo() { return _foo; }\nset foo(value) { _foo = value; }\nPASS\n");
