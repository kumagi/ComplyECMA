/*---
description: chakracore Conversions/bug1.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
__ce.wantPass = true;
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

for (var i = 0; i < 3; i++) {
    Object.prototype['fireEvent'] = function () {
        return this;
    };
    var window = function () {
    };
    (function () {
        if (window.fireEvent()) {
            +window;
        }
    })();
}

print('pass');

;__ce.end(undefined);
