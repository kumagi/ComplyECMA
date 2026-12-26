/*---
description: chakracore Bugs/Win8_486977_BranchStrictEqual.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

// Win8 bug 486977
(function () {
  var a = [[1,2,3],[4,5,6]];
  var b = [[1,2,3],[4,5,6]];

  var testName = "a.length === b.length";
  if (a.length === b.length) WScript.Echo(testName, ": True"); else WScript.Echo(testName, ": False");

  var testName = "a.length !== b.length";
  if (a.length !== b.length) WScript.Echo(testName, ": True"); else WScript.Echo(testName, ": False");
})();

;__ce.end("a.length === b.length : True\na.length !== b.length : False\n");
