/*---
description: chakracore Regex/regex_replacefn_this.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

var result;
'x'.replace(/x/, function() { result = this; });

WScript.Echo(result === this);

;__ce.end("true\n");
