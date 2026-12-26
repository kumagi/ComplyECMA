/*---
description: chakracore Function/funcExpr.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

function write(v) { WScript.Echo(v + ""); }

var count = 0;
function check(scen) {
    var str = "check" + ++count + ": " + scen;
    try {
        var result = eval(scen);
        str += " #" + result;
    } catch (e) {
        str += " @" + e.message;
    }
    
    write(str);
}

var Test0 = function F_Test0()
{
}

var Test1 = function F_Test1()
{
    write(F_Test1);
}

// funcexpression assigned a value
var Test2 = function F_Test2()
{
    write(F_Test2);
    F_Test2 = 100;
    write(F_Test2);
}

//variable with same name
var Test3 = function F_Test3()
{
    write("Test3: " + F_Test3);
    var F_Test3;
    write("Test3: " + F_Test3);
}

// variable with same name with init
var Test4 = function F_Test4()
{
    write("Test4: " + F_Test4);
    var F_Test4 = 100;
    write("Test4: " + F_Test4);
}

// variable with same name with init
var Test5 = function F_Test5()
{
    write("Test5: " + F_Test5);
    var F_Test5;
    F_Test5 = 100;
    write("Test5: " + F_Test5);
}

// argument with same name
var Test6 = function F_Test6(F_Test6)
{
    write("Test6: " + F_Test6);
}

// argument with same name and assignment
var Test7 = function F_Test7(F_Test7)
{
    write("Test7: " + F_Test7);
    F_Test7 = 100;
    write("Test7: " + F_Test7);
}

// argument with same name and assignment
var Test8 = function F_Test8(F_Test8)
{
    write("Test8: " + F_Test8);
    F_Test8 = 100;
    write("Test8: " + F_Test8);
    write("Test8: " + arguments[0]);
}

// argument with same name and assignment
var Test9 = function F_Test9(F_Test9)
{
    write("Test9: " + F_Test9);
    arguments[0] = 100;
    write("Test9: " + F_Test9);
    write("Test9: " + arguments[0]);
}

eval("var Test10 = function F_Test10(){}");

var Test11 = function F_Test11()
{
    eval('write("Test11: " + F_Test11)');
}

eval("var Test12 = function F_Test12(){eval('write(\"Test12: \" + F_Test12)');}");

// funcexpression assigned a value
var Test13 = function F_Test13()
{
    write("Test13: " + F_Test13);
    eval("F_Test13 = 100");
    write("Test13: " + F_Test13);
}

// variable with same name with init
var Test14 = function F_Test14()
{
    write("Test14: " + F_Test14);
    eval("var F_Test14 = 100;");
    write("Test14: " + F_Test14);
}

// variable with same name with init
var Test15 = function F_Test15()
{
    write("Test15: " + F_Test15);
    eval("var F_Test15;");
    write("Test15: " + F_Test15);
    eval("F_Test15 = 100;");
    write("Test15: " + F_Test15);
}

// argument with same name
var Test16 = function F_Test16(F_Test16)
{
    eval("write(F_Test16)");
}

// argument with same name and assignment
var Test17 = function F_Test17(F_Test17)
{
    write("Test17: " + F_Test17);
    eval("F_Test17 = 100;");
    write("Test17: " + F_Test17);
}

// argument with same name and assignment
var Test18 = function F_Test18(F_Test18)
{
    write("Test18: " + F_Test18);
    eval("F_Test18 = 100;");
    write("Test18: " + F_Test18);
    write("Test18: " + arguments[0]);
}

// argument with same name and assignment
var Test19 = function F_Test19(F_Test19)
{
    write("Test19: " + F_Test19);
    eval("arguments[0] = 100;");
    write("Test19: " + F_Test19);
    write("Test19: " + arguments[0]);
}

var Test20 = function F_Test20()
{
  function inner20()
  {
      eval("var F_Test20 = 10");
      write(F_Test20);   
  } 
  inner20();
  WScript.Echo(F_Test20);
  return 0;
}

var Test21 = function F_Test21() 
{
    try {
        var x = function y() {
            var a = function b() {
                eval("WScript.Echo(y)");
                eval("y = 'legacy only'");
                eval("WScript.Echo(y)");
            }
            a();
        }
        x();
    } catch (ex) {
        WScript.Echo(ex);
    }
}

var Test22 = function F_Test22()
{
    eval('try {} catch(e) {} (function e(x){}); WScript.Echo(e);');
    return e;
}

var Test23 = function F_Test23() {
    var x = 1;
    new (function g() { 
        with({}) { 
            WScript.Echo('typeof g === ' + typeof g);
            WScript.Echo('typeof F_Test23 === ' + typeof F_Test23);
            WScript.Echo('typeof x === ' + typeof x);
            if (!x) 
                g(); 
        } 
    } );
}

var Test24 = function F_Test24() {  
    with( "" ){
        (function() { 
           foo(F_Test24);
        })();
    }
    function foo(f) { if (f.name !== 'F_Test24') WScript.Echo('fail Test24') };
}

var numTests = 25;

for (var i=0;i<numTests;i++)
{
    check("Test" + i + "();");
    check("Test" + i + "('hello');");
    check("F_Test" + i + "();");
}

;__ce.end("check1: Test0(); #undefined\ncheck2: Test0('hello'); #undefined\ncheck3: F_Test0(); @'F_Test0' is not defined\nfunction F_Test1()\r\n{\r\n    write(F_Test1);\r\n}\ncheck4: Test1(); #undefined\nfunction F_Test1()\r\n{\r\n    write(F_Test1);\r\n}\ncheck5: Test1('hello'); #undefined\ncheck6: F_Test1(); @'F_Test1' is not defined\nfunction F_Test2()\r\n{\r\n    write(F_Test2);\r\n    F_Test2 = 100;\r\n    write(F_Test2);\r\n}\nfunction F_Test2()\r\n{\r\n    write(F_Test2);\r\n    F_Test2 = 100;\r\n    write(F_Test2);\r\n}\ncheck7: Test2(); #undefined\nfunction F_Test2()\r\n{\r\n    write(F_Test2);\r\n    F_Test2 = 100;\r\n    write(F_Test2);\r\n}\nfunction F_Test2()\r\n{\r\n    write(F_Test2);\r\n    F_Test2 = 100;\r\n    write(F_Test2);\r\n}\ncheck8: Test2('hello'); #undefined\ncheck9: F_Test2(); @'F_Test2' is not defined\nTest3: undefined\nTest3: undefined\ncheck10: Test3(); #undefined\nTest3: undefined\nTest3: undefined\ncheck11: Test3('hello'); #undefined\ncheck12: F_Test3(); @'F_Test3' is not defined\nTest4: undefined\nTest4: 100\ncheck13: Test4(); #undefined\nTest4: undefined\nTest4: 100\ncheck14: Test4('hello'); #undefined\ncheck15: F_Test4(); @'F_Test4' is not defined\nTest5: undefined\nTest5: 100\ncheck16: Test5(); #undefined\nTest5: undefined\nTest5: 100\ncheck17: Test5('hello'); #undefined\ncheck18: F_Test5(); @'F_Test5' is not defined\nTest6: undefined\ncheck19: Test6(); #undefined\nTest6: hello\ncheck20: Test6('hello'); #undefined\ncheck21: F_Test6(); @'F_Test6' is not defined\nTest7: undefined\nTest7: 100\ncheck22: Test7(); #undefined\nTest7: hello\nTest7: 100\ncheck23: Test7('hello'); #undefined\ncheck24: F_Test7(); @'F_Test7' is not defined\nTest8: undefined\nTest8: 100\nTest8: undefined\ncheck25: Test8(); #undefined\nTest8: hello\nTest8: 100\nTest8: 100\ncheck26: Test8('hello'); #undefined\ncheck27: F_Test8(); @'F_Test8' is not defined\nTest9: undefined\nTest9: undefined\nTest9: 100\ncheck28: Test9(); #undefined\nTest9: hello\nTest9: 100\nTest9: 100\ncheck29: Test9('hello'); #undefined\ncheck30: F_Test9(); @'F_Test9' is not defined\ncheck31: Test10(); #undefined\ncheck32: Test10('hello'); #undefined\ncheck33: F_Test10(); @'F_Test10' is not defined\nTest11: function F_Test11()\r\n{\r\n    eval('write(\"Test11: \" + F_Test11)');\r\n}\ncheck34: Test11(); #undefined\nTest11: function F_Test11()\r\n{\r\n    eval('write(\"Test11: \" + F_Test11)');\r\n}\ncheck35: Test11('hello'); #undefined\ncheck36: F_Test11(); @'F_Test11' is not defined\nTest12: function F_Test12(){eval('write(\"Test12: \" + F_Test12)');}\ncheck37: Test12(); #undefined\nTest12: function F_Test12(){eval('write(\"Test12: \" + F_Test12)');}\ncheck38: Test12('hello'); #undefined\ncheck39: F_Test12(); @'F_Test12' is not defined\nTest13: function F_Test13()\r\n{\r\n    write(\"Test13: \" + F_Test13);\r\n    eval(\"F_Test13 = 100\");\r\n    write(\"Test13: \" + F_Test13);\r\n}\nTest13: function F_Test13()\r\n{\r\n    write(\"Test13: \" + F_Test13);\r\n    eval(\"F_Test13 = 100\");\r\n    write(\"Test13: \" + F_Test13);\r\n}\ncheck40: Test13(); #undefined\nTest13: function F_Test13()\r\n{\r\n    write(\"Test13: \" + F_Test13);\r\n    eval(\"F_Test13 = 100\");\r\n    write(\"Test13: \" + F_Test13);\r\n}\nTest13: function F_Test13()\r\n{\r\n    write(\"Test13: \" + F_Test13);\r\n    eval(\"F_Test13 = 100\");\r\n    write(\"Test13: \" + F_Test13);\r\n}\ncheck41: Test13('hello'); #undefined\ncheck42: F_Test13(); @'F_Test13' is not defined\nTest14: function F_Test14()\r\n{\r\n    write(\"Test14: \" + F_Test14);\r\n    eval(\"var F_Test14 = 100;\");\r\n    write(\"Test14: \" + F_Test14);\r\n}\nTest14: 100\ncheck43: Test14(); #undefined\nTest14: function F_Test14()\r\n{\r\n    write(\"Test14: \" + F_Test14);\r\n    eval(\"var F_Test14 = 100;\");\r\n    write(\"Test14: \" + F_Test14);\r\n}\nTest14: 100\ncheck44: Test14('hello'); #undefined\ncheck45: F_Test14(); @'F_Test14' is not defined\nTest15: function F_Test15()\r\n{\r\n    write(\"Test15: \" + F_Test15);\r\n    eval(\"var F_Test15;\");\r\n    write(\"Test15: \" + F_Test15);\r\n    eval(\"F_Test15 = 100;\");\r\n    write(\"Test15: \" + F_Test15);\r\n}\nTest15: undefined\nTest15: 100\ncheck46: Test15(); #undefined\nTest15: function F_Test15()\r\n{\r\n    write(\"Test15: \" + F_Test15);\r\n    eval(\"var F_Test15;\");\r\n    write(\"Test15: \" + F_Test15);\r\n    eval(\"F_Test15 = 100;\");\r\n    write(\"Test15: \" + F_Test15);\r\n}\nTest15: undefined\nTest15: 100\ncheck47: Test15('hello'); #undefined\ncheck48: F_Test15(); @'F_Test15' is not defined\nundefined\ncheck49: Test16(); #undefined\nhello\ncheck50: Test16('hello'); #undefined\ncheck51: F_Test16(); @'F_Test16' is not defined\nTest17: undefined\nTest17: 100\ncheck52: Test17(); #undefined\nTest17: hello\nTest17: 100\ncheck53: Test17('hello'); #undefined\ncheck54: F_Test17(); @'F_Test17' is not defined\nTest18: undefined\nTest18: 100\nTest18: undefined\ncheck55: Test18(); #undefined\nTest18: hello\nTest18: 100\nTest18: 100\ncheck56: Test18('hello'); #undefined\ncheck57: F_Test18(); @'F_Test18' is not defined\nTest19: undefined\nTest19: undefined\nTest19: 100\ncheck58: Test19(); #undefined\nTest19: hello\nTest19: 100\nTest19: 100\ncheck59: Test19('hello'); #undefined\ncheck60: F_Test19(); @'F_Test19' is not defined\n10\nfunction F_Test20()\r\n{\r\n  function inner20()\r\n  {\r\n      eval(\"var F_Test20 = 10\");\r\n      write(F_Test20);   \r\n  } \r\n  inner20();\r\n  WScript.Echo(F_Test20);\r\n  return 0;\r\n}\ncheck61: Test20(); #0\n10\nfunction F_Test20()\r\n{\r\n  function inner20()\r\n  {\r\n      eval(\"var F_Test20 = 10\");\r\n      write(F_Test20);   \r\n  } \r\n  inner20();\r\n  WScript.Echo(F_Test20);\r\n  return 0;\r\n}\ncheck62: Test20('hello'); #0\ncheck63: F_Test20(); @'F_Test20' is not defined\nfunction y() {\r\n            var a = function b() {\r\n                eval(\"WScript.Echo(y)\");\r\n                eval(\"y = 'legacy only'\");\r\n                eval(\"WScript.Echo(y)\");\r\n            }\r\n            a();\r\n        }\nfunction y() {\r\n            var a = function b() {\r\n                eval(\"WScript.Echo(y)\");\r\n                eval(\"y = 'legacy only'\");\r\n                eval(\"WScript.Echo(y)\");\r\n            }\r\n            a();\r\n        }\ncheck64: Test21(); #undefined\nfunction y() {\r\n            var a = function b() {\r\n                eval(\"WScript.Echo(y)\");\r\n                eval(\"y = 'legacy only'\");\r\n                eval(\"WScript.Echo(y)\");\r\n            }\r\n            a();\r\n        }\nfunction y() {\r\n            var a = function b() {\r\n                eval(\"WScript.Echo(y)\");\r\n                eval(\"y = 'legacy only'\");\r\n                eval(\"WScript.Echo(y)\");\r\n            }\r\n            a();\r\n        }\ncheck65: Test21('hello'); #undefined\ncheck66: F_Test21(); @'F_Test21' is not defined\ncheck67: Test22(); @'e' is not defined\ncheck68: Test22('hello'); @'e' is not defined\ncheck69: F_Test22(); @'F_Test22' is not defined\ntypeof g === function\ntypeof F_Test23 === function\ntypeof x === number\ncheck70: Test23(); #undefined\ntypeof g === function\ntypeof F_Test23 === function\ntypeof x === number\ncheck71: Test23('hello'); #undefined\ncheck72: F_Test23(); @'F_Test23' is not defined\ncheck73: Test24(); #undefined\ncheck74: Test24('hello'); #undefined\ncheck75: F_Test24(); @'F_Test24' is not defined\n");
