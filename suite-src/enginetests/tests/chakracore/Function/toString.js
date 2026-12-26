/*---
description: chakracore Function/toString.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------


var a = 1;
function foo() { var x = 1; }
var m = foo.toString();
WScript.Echo("Test 'toString()' on simple function:")
WScript.Echo(m);
WScript.Echo("Test 'toString()' on builtin function parseFloat:")
WScript.Echo(parseFloat.toString());

var an = function() {
    //anonymous
    a = a + 1;
}
WScript.Echo("Test 'toString()' on anonymous function:")
WScript.Echo(an.toString());

WScript.Echo("Test 'toString()' on an anonymous, unhinted function expression:");
WScript.Echo(function () { });

WScript.Echo("Test 'toString()' on an anonymous, unhinted function expression in parentheses (different behavior in standards mode):");
WScript.Echo((function () { }));

WScript.Echo("Test 'toString()' on parent and nested function:")
function parent() {
    WScript.Echo("in parent");
    var bb = 1;
    function nested() {
        WScript.Echo("in nested");
        bb = 2;
    }
    nested();
    WScript.Echo(nested.toString());

}
parent();
WScript.Echo(parent.toString());

WScript.Echo('Test "somestring".indexOf.toString():')
WScript.Echo("somestring".indexOf.toString());

WScript.Echo('Test "somestring".indexOf:')
WScript.Echo("somestring".indexOf);

;__ce.end("Test 'toString()' on simple function:\nfunction foo() { var x = 1; }\nTest 'toString()' on builtin function parseFloat:\nfunction parseFloat() { [native code] }\nTest 'toString()' on anonymous function:\nfunction() {\r\n    //anonymous\r\n    a = a + 1;\r\n}\nTest 'toString()' on an anonymous, unhinted function expression:\nfunction () { }\nTest 'toString()' on an anonymous, unhinted function expression in parentheses (different behavior in standards mode):\nfunction () { }\nTest 'toString()' on parent and nested function:\nin parent\nin nested\nfunction nested() {\r\n        WScript.Echo(\"in nested\");\r\n        bb = 2;\r\n    }\nfunction parent() {\r\n    WScript.Echo(\"in parent\");\r\n    var bb = 1;\r\n    function nested() {\r\n        WScript.Echo(\"in nested\");\r\n        bb = 2;\r\n    }\r\n    nested();\r\n    WScript.Echo(nested.toString());\r\n\r\n}\nTest \"somestring\".indexOf.toString():\nfunction indexOf() { [native code] }\nTest \"somestring\".indexOf:\nfunction indexOf() { [native code] }\n");
