/*---
description: chakracore Bugs/Math.abs_TypeSpecOnIntMin.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
__ce.wantPass = true;
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

var ary = Array();
var func2 = function (a) {
  var i = 1;
  do {
    if (i++ >= 2) {
      break;
    }
    ary.push(a);
    a = Math.abs(-2147483648);
  } while (true);
};
func2(3);
func2(132);

WScript.Echo("pass");

;__ce.end(undefined);
