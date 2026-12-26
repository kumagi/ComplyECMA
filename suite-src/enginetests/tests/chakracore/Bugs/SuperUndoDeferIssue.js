/*---
description: chakracore Bugs/SuperUndoDeferIssue.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
__ce.wantPass = true;
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

var obj = {
    mSloppy() {
        try {
            super[
                __v_12000] = 55;
        } catch (__v_12004) {
        }
        try {
        } catch (__v_12005) {
        }
    }
};
// There shouldn't be any SyntaxError
print("PASSED");
;__ce.end(undefined);
