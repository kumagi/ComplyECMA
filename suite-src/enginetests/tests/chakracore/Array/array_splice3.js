/*---
description: chakracore Array/array_splice3.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

var echo = WScript.Echo;

// no argument
var a = [0, 1, 2, 3, 4];
echo("splice no arg:", a, "||", a.splice());

// "start" only
var starts = [-2, 0, 2, 8];
for (var i = 0; i < starts.length; i++) {
    var a = [0, 1, 2, 3, 4];
    var start = starts[i];
    echo("splice at " + start + ":", a, "||", a.splice(start));
}

;__ce.end("splice no arg: 0,1,2,3,4 || \nsplice at -2: 0,1,2 || 3,4\nsplice at 0:  || 0,1,2,3,4\nsplice at 2: 0,1 || 2,3,4\nsplice at 8: 0,1,2,3,4 || \n");
