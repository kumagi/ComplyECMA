/*---
description: chakracore LetConst/m.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------


function f() {

    let a = 2;
    return a;
};
const x = f();
WScript.Echo(x);
;__ce.end("2\n");
