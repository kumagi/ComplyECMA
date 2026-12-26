/*---
description: chakracore inlining/recursiveCallbacks.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
__ce.wantPass = true;
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

function r(t) {
    if (!(this instanceof r)) {
        return new r(t);
    }
}

function foo() {}

r(foo);
r(foo);
r(foo);

WScript.Echo("Passed");
;__ce.end(undefined);
