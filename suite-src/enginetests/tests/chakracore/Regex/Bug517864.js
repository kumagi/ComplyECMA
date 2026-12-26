/*---
description: chakracore Regex/Bug517864.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
__ce.wantPass = true;
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

﻿function deferredWithRegex() {
    return /[\uD800\uDC00\uFFFF]/.test("\uFFFF");
}

if (deferredWithRegex()) {
    WScript.Echo("Pass");
}

;__ce.end(undefined);
