/*---
description: chakracore strict/24.properties.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

var scenario = "add property after it was deleted for non-extensible object";
var a = {x:0, get y() { return 0;}}; // Force to use DictionaryTypeHandler before the property is deleted.
delete a.x;
Object.preventExtensions(a);
try {
  a.x = 1;
  WScript.Echo("Return:", scenario);
} catch (ex) {
  WScript.Echo("Exception:", scenario);
}

;__ce.end("Return: add property after it was deleted for non-extensible object\n");
