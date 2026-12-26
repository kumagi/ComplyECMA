/*---
description: chakracore es6/bug_OS13976524.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
__ce.wantPass = true;
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------



var tests = [
  {
    name: "Lambda with a string constant on the following line shouldn't AV",
    body: function () {
jtmchw => z
'123'
    }
  },
];

testRunner.runTests(tests, { verbose: WScript.Arguments[0] != "summary" });

;__ce.end(undefined);
