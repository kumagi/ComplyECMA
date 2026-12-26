/*---
description: chakracore Array/array_slice.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

var x = [1, 2, 3, 4, 5, 6, 7, 8]
WScript.Echo(x.slice(9,11));
WScript.Echo(x.slice(1, "abc", 5, 9));
WScript.Echo(x.slice());
WScript.Echo(x.slice(3));
WScript.Echo(x.slice(9));
WScript.Echo(x.slice(-19));
WScript.Echo(x.slice(-7, 4));
WScript.Echo(x.slice(2, -4));
WScript.Echo(x.slice(5, 2));
WScript.Echo(x.slice(-12, -9));
WScript.Echo(x.slice(-12, -15));


var large = new Array(1000000);
for (var i = 0; i < large.length; i++)
{
    large[i] = 0;
}

s = large.slice(0, large.length - 1);

WScript.Echo(s.length);




;__ce.end("\n\n1,2,3,4,5,6,7,8\n4,5,6,7,8\n\n1,2,3,4,5,6,7,8\n2,3,4\n3,4\n\n\n\n999999\n");
