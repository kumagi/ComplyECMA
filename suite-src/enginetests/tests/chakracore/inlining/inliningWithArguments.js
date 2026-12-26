/*---
description: chakracore inlining/inliningWithArguments.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
__ce.wantPass = true;
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

var test = function() {
    function getArgs() {
        return arguments;
    }
    var args = getArgs(2, 3);
    if(args.length === 2)
    {
        WScript.Echo("PASSED");
    }
    else
    {
        WScript.Echo(args.length);
    }
}
test();

;__ce.end(undefined);
