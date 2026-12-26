/*---
description: chakracore Optimizer/test100.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

(function(){
  var c = 1;
  var h;
  h <<= 1;
  var a = (1 / (0 - h));
  WScript.Echo("a = " + a);
})();

;__ce.end("a = Infinity\n");
