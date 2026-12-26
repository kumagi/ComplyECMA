/*---
description: chakracore utf8/OS_2977448.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
__ce.wantPass = true;
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

try {
    // Ensure that character classifier does not incorrectly classify \u2e2f as a letter.
    eval("ⸯ");
} catch (e) {
    if (e instanceof SyntaxError) {
        WScript.Echo("PASS");
    } else {
        WScript.Echo(e);
    }
}

;__ce.end(undefined);
