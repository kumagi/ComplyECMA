/*---
description: chakracore Strings/fromCodePoint.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
__ce.wantPass = true;
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

function f() {
    var var_0 = new Array(1024);
    for (var var_1 = 0; ; var_1 += 1024) {
        var_0[var_1] = String.fromCodePoint(var_1);
    }
}

try {
    f();
}
catch(e) {
    WScript.Echo("pass");
}

;__ce.end(undefined);
