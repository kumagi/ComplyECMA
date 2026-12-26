/*---
description: chakracore Bugs/bug8554038.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

var obj1 = {};
var obj2 = {};
obj1.method1 = rest;

function foo() {
  bar(1, 2);
}

function bar() {
  obj1.method1.apply(obj2, arguments);
}

function rest(arg1, ...argRest) {
  WScript.Echo(argRest.length);
}

foo();
foo();

;__ce.end("1\n1\n");
