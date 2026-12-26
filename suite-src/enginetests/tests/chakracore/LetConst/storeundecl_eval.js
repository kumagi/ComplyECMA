/*---
description: chakracore LetConst/storeundecl_eval.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

function print(x) { WScript.Echo(x+''); }

eval('function test2() {    x = 10;   }');

try { test2(); } catch (e) { print(e); }

Object.defineProperty(this, 'accessor', { configurable: true, get: function () { return false; } });

try { test2(); } catch (e) { print(e); }

let x;

;__ce.end("ReferenceError: Use before declaration\nReferenceError: Use before declaration\n");
