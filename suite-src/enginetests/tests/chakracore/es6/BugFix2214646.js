/*---
description: chakracore es6/BugFix2214646.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
__ce.wantPass = true;
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

var pass = true;
function test() {
  var c = function () {};
  
  function shapeyConstructor() 
  {
    for (var x in Array(c = '', ...NaN, c = '')) {}
  }
  
    try 
    {
      var f = shapeyConstructor();
    } catch (e) {}
  if(typeof c !== "string")
  {
   print("FAIL: type of is "+typeof c);
   pass = false;
  }
}
test();
test();
test();
pass ? print("PASS") : print("FAIL");
;__ce.end(undefined);
