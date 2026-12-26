/*---
description: chakracore Math/neg.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

function test0(){
    var x1 = -(1 << 31);
    var x2 = -(0x80000000 | 0);
    var x3 = -(0x80000000 + 0);
    var x4 = -(0x80000000);
    WScript.Echo("x1 = " + x1 + "   x2 = " + x2 + "   x3 = " + x3 + "   x4 = " + x4);
};

// generate profile
test0();

function test1(){
  var negate = function(p0){
    for(var i=0; i < 2; i++ ) {
      p0 =(- p0);
      WScript.Echo(p0);
    }
  }
  negate(-2147483648);
  negate(-5);
  negate(-1073741824);
};

test1();

;__ce.end("x1 = 2147483648   x2 = 2147483648   x3 = -2147483648   x4 = -2147483648\n2147483648\n-2147483648\n5\n-5\n1073741824\n-1073741824\n");
