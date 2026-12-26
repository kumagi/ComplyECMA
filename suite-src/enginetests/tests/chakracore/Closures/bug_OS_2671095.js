/*---
description: chakracore Closures/bug_OS_2671095.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
__ce.wantPass = true;
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

function test() {
    function inner() {
        (function f() { eval(""); })();
    }
    inner();
}
test();
WScript.Echo("passed");

;__ce.end(undefined);
