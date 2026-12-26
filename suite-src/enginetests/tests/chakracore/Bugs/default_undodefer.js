/*---
description: chakracore Bugs/default_undodefer.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
__ce.wantPass = true;
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

// Validating that function with default does not assert with ForceUndoDefer
var bar = function () { }

function foo(a = function () {} ) { 
    print("Pass");
}

foo();

;__ce.end(undefined);
