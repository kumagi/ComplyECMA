/*---
description: chakracore EH/tryfinallybug0.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

function foo(arg0){
  WScript.Echo(" in " + arg0);
       ui32;
  try {
    try {
      var num = 100;
      if (arg0 == 1) {
      num.toPrecision(500);
      }
    }
    finally {
      if (arg0 == 1) {
        foo(2);
      }
      if (arg0 == 2) {
        ui32[187953167];
      }
    }
  }
  catch(e) {
          WScript.Echo(e);
  }
  WScript.Echo(" done " + arg0);
}

var ui32 = new Uint32Array();
foo(0);
foo(0);
foo(1);


;__ce.end(" in 0\n done 0\n in 0\n done 0\n in 1\n in 2\n done 2\nRangeError: The precision is out of range\n done 1\n");
