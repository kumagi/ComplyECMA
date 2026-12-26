/*---
description: chakracore es6/bug_981217.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

function b() { return eval("super.base()") }
try {b()} catch(e) { WScript.Echo(e) } 


;__ce.end("ReferenceError: Missing or invalid 'super' binding\n");
