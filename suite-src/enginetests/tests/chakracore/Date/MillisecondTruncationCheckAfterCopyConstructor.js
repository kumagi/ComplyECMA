/*---
description: chakracore Date/MillisecondTruncationCheckAfterCopyConstructor.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

var a = new Date(Date.now());
a.setMilliseconds(491);
var b = new Date(a);
WScript.Echo("Date A: ",a.getMilliseconds());
WScript.Echo("Date B: ",b.getMilliseconds());

;__ce.end("Date A:  491\nDate B:  491\n");
