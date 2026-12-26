/*---
description: chakracore Regex/match_global.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

var p = /(\d*)(\D*)/g;
var s = "123!234!567";

while (true)
{
    var r = p.exec(s);
    WScript.Echo("result=" + r);
    WScript.Echo("p.lastIndex=" + p.lastIndex);
    if (r[0].length == 0) { break; }
}

;__ce.end("result=123!,123,!\np.lastIndex=4\nresult=234!,234,!\np.lastIndex=8\nresult=567,567,\np.lastIndex=11\nresult=,,\np.lastIndex=11\n");
