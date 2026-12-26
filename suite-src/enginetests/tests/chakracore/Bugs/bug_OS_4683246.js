/*---
description: chakracore Bugs/bug_OS_4683246.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
__ce.wantPass = true;
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

const w = 0;
var z = {};
z.__proto__ = this;
w;
for (p in [0]) {  }
print("pass");

;__ce.end(undefined);
