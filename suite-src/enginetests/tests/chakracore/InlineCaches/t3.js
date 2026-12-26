/*---
description: chakracore InlineCaches/t3.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

var a = { x: 20, y: 30 };
Object.freeze(a);
delete a.x;
a.x

var a = { x: 20, y: 30 };

WScript.Echo("ok");
;__ce.end("ok\n");
