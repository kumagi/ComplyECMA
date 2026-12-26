/*---
description: chakracore Bugs/function_id_destructured_reparse.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
__ce.wantPass = true;
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

function test0() {
    ({
        p: o = ({
            bar() {
                (function () {})
            }
        },
        (this))
    } = 0)
}
test0()

console.log('pass');

;__ce.end(undefined);
