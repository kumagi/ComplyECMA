/*---
description: chakracore Strings/split1.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

WScript.Echo("Test : var ss = new String(\"HellosWorldsTosFoosBar\");");
ss = new String("HellosWorldsTosFoosBar");

arr = ss.split();
WScript.Echo("ss.split(): Length:" + arr.length + ". Values:" + arr);

arr = ss.split("");
WScript.Echo("ss.split(\"\"): Length:" + arr.length + ". Values:" + arr);

arr = ss.split("s");
WScript.Echo("ss.split(\"s\"): Length:" + arr.length + ". Values:" + arr);

WScript.Echo("Test : var ss = new String(\"firstbsecondb\" + \"thirdbfo\" + \"urthbfifthb\");");
ss = new String("firstbsecondb" + "thirdbfo" + "urthbfifthb");

arr = ss.split();
WScript.Echo("ss.split(): Length:" + arr.length + ". Values:" + arr);

arr = ss.split("");
WScript.Echo("ss.split(\"\"): Length:" + arr.length + ". Values:" + arr);

arr = ss.split("b");
WScript.Echo("ss.split(\"b\"): Length:" + arr.length + ". Values:" + arr);

WScript.Echo("Test : var ss = new String(\"0123\" + \"0123456789\" + \"\" + \"hideundefined01234567\" + \"234567\");");
ss = new String("0123" + "0123456789" + "" + "hideundefined01234567" + "234567");

arr = ss.split();
WScript.Echo("ss.split(): Length:" + arr.length + ". Values:" + arr);

arr = ss.split("");
WScript.Echo("ss.split(\"\"): Length:" + arr.length + ". Values:" + arr);

arr = ss.split("undefined");
WScript.Echo("ss.split(\"undefined\"): Length:" + arr.length + ". Values:" + arr);

arr = ss.split("2", 1000);
WScript.Echo("ss.split(\"2\", 1000): Length:" + arr.length + ". Values:" + arr);

arr = ss.split("2", 2);
WScript.Echo("ss.split(\"2\", 2): Length:" + arr.length + ". Values:" + arr);

arr = ss.split("2", 0);
WScript.Echo("ss.split(\"2\", 0): Length:" + arr.length + ". Values:" + arr);

arr = ss.split("2", undefined);
WScript.Echo("ss.split(\"2\", undefined): Length:" + arr.length + ". Values:" + arr);

arr = ss.split("2", null);
WScript.Echo("ss.split(\"2\", null): Length:" + arr.length + ". Values:" + arr);

arr = ss.split("2", -3);
WScript.Echo("ss.split(\"2\", -3): Length:" + arr.length + ". Values:" + arr);

arr = ss.split("2", 1.3);
WScript.Echo("ss.split(\"2\", 1.3): Length:" + arr.length + ". Values:" + arr);

arr = ss.split("2", -1.3);
WScript.Echo("ss.split(\"2\", -1.3): Length:" + arr.length + ". Values:" + arr);

arr = ss.split("2", 2 - Math.pow(2, 32));
WScript.Echo("ss.split(\"2\", 2 - Math.pow(2, 32)): Length:" + arr.length + ". Values:" + arr);

arr = ss.split("2", 2.3 - Math.pow(2, 32));
WScript.Echo("ss.split(\"2\", 2.3 - Math.pow(2, 32)): Length:" + arr.length + ". Values:" + arr);

arr = ss.split(void 0, 0);
WScript.Echo("ss.split(void 0, 0): Length:" + arr.length + ". Values:" + arr);

//implicit calls
var a = 1;
var b = 2;
var obj = {toString: function(){ a=3; return "Hello World";}};
a = b;
Object.prototype.split = String.prototype.split;
var f = obj.split();
WScript.Echo (a);

;__ce.end("Test : var ss = new String(\"HellosWorldsTosFoosBar\");\nss.split(): Length:1. Values:HellosWorldsTosFoosBar\nss.split(\"\"): Length:22. Values:H,e,l,l,o,s,W,o,r,l,d,s,T,o,s,F,o,o,s,B,a,r\nss.split(\"s\"): Length:5. Values:Hello,World,To,Foo,Bar\nTest : var ss = new String(\"firstbsecondb\" + \"thirdbfo\" + \"urthbfifthb\");\nss.split(): Length:1. Values:firstbsecondbthirdbfourthbfifthb\nss.split(\"\"): Length:32. Values:f,i,r,s,t,b,s,e,c,o,n,d,b,t,h,i,r,d,b,f,o,u,r,t,h,b,f,i,f,t,h,b\nss.split(\"b\"): Length:6. Values:first,second,third,fourth,fifth,\nTest : var ss = new String(\"0123\" + \"0123456789\" + \"\" + \"hideundefined01234567\" + \"234567\");\nss.split(): Length:1. Values:01230123456789hideundefined01234567234567\nss.split(\"\"): Length:41. Values:0,1,2,3,0,1,2,3,4,5,6,7,8,9,h,i,d,e,u,n,d,e,f,i,n,e,d,0,1,2,3,4,5,6,7,2,3,4,5,6,7\nss.split(\"undefined\"): Length:2. Values:01230123456789hide,01234567234567\nss.split(\"2\", 1000): Length:5. Values:01,301,3456789hideundefined01,34567,34567\nss.split(\"2\", 2): Length:2. Values:01,301\nss.split(\"2\", 0): Length:0. Values:\nss.split(\"2\", undefined): Length:5. Values:01,301,3456789hideundefined01,34567,34567\nss.split(\"2\", null): Length:0. Values:\nss.split(\"2\", -3): Length:5. Values:01,301,3456789hideundefined01,34567,34567\nss.split(\"2\", 1.3): Length:1. Values:01\nss.split(\"2\", -1.3): Length:5. Values:01,301,3456789hideundefined01,34567,34567\nss.split(\"2\", 2 - Math.pow(2, 32)): Length:2. Values:01,301\nss.split(\"2\", 2.3 - Math.pow(2, 32)): Length:3. Values:01,301,3456789hideundefined01\nss.split(void 0, 0): Length:0. Values:\n3\n");
