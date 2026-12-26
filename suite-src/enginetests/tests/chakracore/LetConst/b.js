/*---
description: chakracore LetConst/b.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

const x = 10;
(function f() {
    let x = "abacaba";
    WScript.Echo(x);
})();
WScript.Echo(x);

;__ce.end("abacaba\n10\n");
