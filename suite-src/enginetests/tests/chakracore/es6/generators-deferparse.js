/*---
description: chakracore es6/generators-deferparse.js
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
    eval("function f1() { class c extends BaseClass { *f3(a = yield) { } } };");
    WScript.Echo('FAILED');
} catch (e) {
    if (e instanceof SyntaxError) {
        WScript.Echo('PASSED');
    } else {
        WScript.Echo('FAILED');
    }
}
;__ce.end(undefined);
