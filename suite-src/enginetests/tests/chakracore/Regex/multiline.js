/*---
description: chakracore Regex/multiline.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------


var str = "a b\nc d\ne f";
WScript.Echo(str.replace(/^a/g, "replaced"));
WScript.Echo();
WScript.Echo(str.replace(/^a/gm, "replaced"));
WScript.Echo();
WScript.Echo(str.replace(/b$/g, "replaced"));
WScript.Echo();
WScript.Echo(str.replace(/b$/gm, "replaced"));
WScript.Echo();
WScript.Echo(str.replace(/^c d$/g, "replaced"));
WScript.Echo();
WScript.Echo(str.replace(/^c d$/gm, "replaced"));
WScript.Echo();
WScript.Echo(str.replace(/^e/g, "replaced"));
WScript.Echo();
WScript.Echo(str.replace(/^e/gm, "replaced"));
WScript.Echo();
WScript.Echo(str.replace(/f$/g, "replaced"));
WScript.Echo();
WScript.Echo(str.replace(/f$/gm, "replaced"));


;__ce.end("replaced b\nc d\ne f\n\nreplaced b\nc d\ne f\n\na b\nc d\ne f\n\na replaced\nc d\ne f\n\na b\nc d\ne f\n\na b\nreplaced\ne f\n\na b\nc d\ne f\n\na b\nc d\nreplaced f\n\na b\nc d\ne replaced\n\na b\nc d\ne replaced\n");
