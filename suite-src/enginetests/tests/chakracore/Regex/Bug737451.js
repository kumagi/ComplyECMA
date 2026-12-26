/*---
description: chakracore Regex/Bug737451.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

WScript.Echo("abc".replace(/(b)/, "$1"));
WScript.Echo("abc".replace(/(b)/, "$01"));
WScript.Echo("abc".replace(/(b)/, "$00"));
WScript.Echo("abc".replace(/(b)/, "$0"));
;__ce.end("abc\nabc\na$00c\na$0c\n");
