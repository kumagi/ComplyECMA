/*---
description: chakracore GlobalFunctions/parseShortCut.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

function Test(i)
{
    WScript.Echo(parseInt(i).toString());
    WScript.Echo(parseFloat(i).toString());
    WScript.Echo(parseInt(-i).toString());
    WScript.Echo(parseFloat(-i).toString());
}
Test(400012312542180394829e30);
Test(4.00012312542180394829e21);
Test(4.00012312542180394829e20);
Test(9.9999999999999999999e20);
Test(1e20);
Test(Infinity);
Test(NaN);

Test(0.00001);
Test(0.000001);
Test(0.0000001);
Test(0.0000000000000001);

;__ce.end("4\n4.000123125421804e+50\n-4\n-4.000123125421804e+50\n4\n4.000123125421804e+21\n-4\n-4.000123125421804e+21\n400012312542180400000\n400012312542180400000\n-400012312542180400000\n-400012312542180400000\n1\n1e+21\n-1\n-1e+21\n100000000000000000000\n100000000000000000000\n-100000000000000000000\n-100000000000000000000\nNaN\nInfinity\nNaN\n-Infinity\nNaN\nNaN\nNaN\nNaN\n0\n0.00001\n0\n-0.00001\n0\n0.000001\n0\n-0.000001\n1\n1e-7\n-1\n-1e-7\n1\n1e-16\n-1\n-1e-16\n");
