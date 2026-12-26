/*---
description: chakracore Bugs/profiledArgs.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
__ce.wantPass = true;
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

function bar(){}
function foo(a)
{
  new bar(10,a);
}
foo({})
print("passed");
;__ce.end(undefined);
