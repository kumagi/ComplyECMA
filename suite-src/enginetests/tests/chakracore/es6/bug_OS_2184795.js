/*---
description: chakracore es6/bug_OS_2184795.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
__ce.wantPass = true;
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

var x = [,,];
Object.preventExtensions(x);
try { new WeakMap(x); } catch (e) { }
WScript.Echo("passed");

;__ce.end(undefined);
