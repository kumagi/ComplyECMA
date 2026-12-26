/*---
description: chakracore es6/function-expr-capture2.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
__ce.wantPass = true;
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

eval(
    '(function f() {' +
    '     with({}) {' +
    '         (function () {' +
    '             return f;' +
    '         })();' +
    '     }' +
    ' }());'
);

WScript.Echo('pass');

;__ce.end(undefined);
