/*---
description: chakracore Number/toString.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Copyright (c) ChakraCore Project Contributors. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

runTest('new Number("444" + "123")');
runTest('new Number(-444123)');
runTest('new Number("444" + "123.789123456789875436")');
runTest('new Number(-444123.78963636363636363636)');
runTest('new Number(0)');
runTest('0.9999999999999999e21');
runTest('1e21');
runTest('1.0000000000000001e21');
runTest('-1.0000000000000001e21');

function runTest(numberToTestAsString)
{
    writeLine("Test: " + numberToTestAsString);
    var n = eval(numberToTestAsString + ";");

    writeLine("n.toString():  " + n.toString());
    writeLine("n.toString(10):  " + n.toString(10));
    writeLine("n.toString(8):  " + n.toString(8));
    writeLine("n.toString(2):  " + n.toString(2));
    writeLine("n.toString(16):  " + n.toString(16));
    if (!numberToTestAsString.endsWith('e21')) {
      // Different results on Linux arm64 due to some rounding errors
      // TODO: check Js::NumberUtilities::FNonZeroFiniteDblToStr()
      writeLine("n.toString(25):  " + n.toString(25));
    }

    writeLine("n.toFixed():  " + n.toFixed());
    writeLine("n.toFixed(0):  " + n.toFixed(0));
    writeLine("n.toFixed(2):  " + n.toFixed(2));
    writeLine("n.toFixed(5):  " + n.toFixed(5));
    writeLine("n.toFixed(20):  " + n.toFixed(20));
    safeCall(function () { n.toFixed(-1); });
    safeCall(function () { n.toFixed(21); });

    writeLine("n.toExponential():  " + n.toExponential());
    writeLine("n.toExponential(undefined):  " + n.toExponential(undefined));
    writeLine("n.toExponential(2):  " + n.toExponential(2));
    writeLine("n.toExponential(5):  " + n.toExponential(5));

    writeLine("n.toPrecision():  " + n.toPrecision());
    writeLine("n.toPrecision(2):  " + n.toPrecision(2));
    writeLine("n.toPrecision(5):  " + n.toPrecision(5));
    writeLine("n.toPrecision(20):  " + n.toPrecision(20));

    // test toFixed toString round formatting
    if ( !(1.25499999999999989342.toFixed(2) + "" == "1.25") ||
         !(1.255.toFixed(2) + "" == "1.25") ||
         !(1.245.toFixed(2) + "" == "1.25") ||
         !(8.255.toFixed(2) + "" == "8.26") ) {
        throw Error("1.255.toFixed(2) != 1.25 or 8.255.toFixed(2) != 8.26 ??");
    }

    var rstr = "";
    for(var i = 0.0001; i < 0.001; i += 0.0001) {
        rstr += i.toPrecision(3) + "";
    }

    if (rstr != "0.0001000.0002000.0003000.0004000.0005000.0006000.0007000.0008000.000900") {
        throw new Error(rstr + " != " +
                "0.0001000.0002000.0003000.0004000.0005000.0006000.0007000.0008000.000900");
    }

    if (-4.223372036854776e+12 + "" != -4.223372036854776e+12.toFixed(3)) {
        // original number is;
        // -4223372036854.77587890625
        // We don't know the 8 after 775
        // Our default approach is to pick upperBound
        throw Error("-4.223372036854776e+12 -> -4223372036854.776");
    }
    writeLine("");
}

// Helpers

function writeLine(str)
{
    WScript.Echo("" + str);
}

function safeCall(func)
{
    try
    {
        return func();
    }
    catch (ex)
    {
        writeLine(ex.name + ": " + ex.message);
    }
}

;__ce.end("Test: new Number(\"444\" + \"123\")\nn.toString():  444123\nn.toString(10):  444123\nn.toString(8):  1543333\nn.toString(2):  1101100011011011011\nn.toString(16):  6c6db\nn.toString(25):  13aen\nn.toFixed():  444123\nn.toFixed(0):  444123\nn.toFixed(2):  444123.00\nn.toFixed(5):  444123.00000\nn.toFixed(20):  444123.00000000000000000000\nRangeError: The number of fractional digits is out of range\nRangeError: The number of fractional digits is out of range\nn.toExponential():  4.44123e+5\nn.toExponential(undefined):  4.44123e+5\nn.toExponential(2):  4.44e+5\nn.toExponential(5):  4.44123e+5\nn.toPrecision():  444123\nn.toPrecision(2):  4.4e+5\nn.toPrecision(5):  4.4412e+5\nn.toPrecision(20):  444123.00000000000000\n\nTest: new Number(-444123)\nn.toString():  -444123\nn.toString(10):  -444123\nn.toString(8):  -1543333\nn.toString(2):  -1101100011011011011\nn.toString(16):  -6c6db\nn.toString(25):  -13aen\nn.toFixed():  -444123\nn.toFixed(0):  -444123\nn.toFixed(2):  -444123.00\nn.toFixed(5):  -444123.00000\nn.toFixed(20):  -444123.00000000000000000000\nRangeError: The number of fractional digits is out of range\nRangeError: The number of fractional digits is out of range\nn.toExponential():  -4.44123e+5\nn.toExponential(undefined):  -4.44123e+5\nn.toExponential(2):  -4.44e+5\nn.toExponential(5):  -4.44123e+5\nn.toPrecision():  -444123\nn.toPrecision(2):  -4.4e+5\nn.toPrecision(5):  -4.4412e+5\nn.toPrecision(20):  -444123.00000000000000\n\nTest: new Number(\"444\" + \"123.789123456789875436\")\nn.toString():  444123.7891234568\nn.toString(10):  444123.7891234568\nn.toString(8):  1543333.62401776537\nn.toString(2):  1101100011011011011.110010100000001111111110101011111\nn.toString(16):  6c6db.ca03feaf8\nn.toString(25):  13aen.ji518io\nn.toFixed():  444124\nn.toFixed(0):  444124\nn.toFixed(2):  444123.79\nn.toFixed(5):  444123.78912\nn.toFixed(20):  444123.78912345680000000000\nRangeError: The number of fractional digits is out of range\nRangeError: The number of fractional digits is out of range\nn.toExponential():  4.441237891234568e+5\nn.toExponential(undefined):  4.441237891234568e+5\nn.toExponential(2):  4.44e+5\nn.toExponential(5):  4.44124e+5\nn.toPrecision():  444123.7891234568\nn.toPrecision(2):  4.4e+5\nn.toPrecision(5):  4.4412e+5\nn.toPrecision(20):  444123.78912345680000\n\nTest: new Number(-444123.78963636363636363636)\nn.toString():  -444123.7896363636\nn.toString(10):  -444123.7896363636\nn.toString(8):  -1543333.62422633653\nn.toString(2):  -1101100011011011011.110010100010010110011011110101011\nn.toString(16):  -6c6db.ca259bd58\nn.toString(25):  -13aen.jid1hf8\nn.toFixed():  -444124\nn.toFixed(0):  -444124\nn.toFixed(2):  -444123.79\nn.toFixed(5):  -444123.78964\nn.toFixed(20):  -444123.78963636360000000000\nRangeError: The number of fractional digits is out of range\nRangeError: The number of fractional digits is out of range\nn.toExponential():  -4.441237896363636e+5\nn.toExponential(undefined):  -4.441237896363636e+5\nn.toExponential(2):  -4.44e+5\nn.toExponential(5):  -4.44124e+5\nn.toPrecision():  -444123.7896363636\nn.toPrecision(2):  -4.4e+5\nn.toPrecision(5):  -4.4412e+5\nn.toPrecision(20):  -444123.78963636360000\n\nTest: new Number(0)\nn.toString():  0\nn.toString(10):  0\nn.toString(8):  0\nn.toString(2):  0\nn.toString(16):  0\nn.toString(25):  0\nn.toFixed():  0\nn.toFixed(0):  0\nn.toFixed(2):  0.00\nn.toFixed(5):  0.00000\nn.toFixed(20):  0.00000000000000000000\nRangeError: The number of fractional digits is out of range\nRangeError: The number of fractional digits is out of range\nn.toExponential():  0e+0\nn.toExponential(undefined):  0e+0\nn.toExponential(2):  0.00e+0\nn.toExponential(5):  0.00000e+0\nn.toPrecision():  0\nn.toPrecision(2):  0.0\nn.toPrecision(5):  0.0000\nn.toPrecision(20):  0.0000000000000000000\n\nTest: 0.9999999999999999e21\nn.toString():  999999999999999900000\nn.toString(10):  999999999999999900000\nn.toString(8):  154327115334273647400000\nn.toString(2):  1101100011010111001001101011011100010111011110100111100000000000000000\nn.toString(16):  3635c9adc5de9e0000\nn.toFixed():  999999999999999900000\nn.toFixed(0):  999999999999999900000\nn.toFixed(2):  999999999999999900000.00\nn.toFixed(5):  999999999999999900000.00000\nn.toFixed(20):  999999999999999900000.00000000000000000000\nRangeError: The number of fractional digits is out of range\nRangeError: The number of fractional digits is out of range\nn.toExponential():  9.999999999999999e+20\nn.toExponential(undefined):  9.999999999999999e+20\nn.toExponential(2):  1.00e+21\nn.toExponential(5):  1.00000e+21\nn.toPrecision():  999999999999999900000\nn.toPrecision(2):  1.0e+21\nn.toPrecision(5):  1.0000e+21\nn.toPrecision(20):  9.9999999999999990000e+20\n\nTest: 1e21\nn.toString():  1e+21\nn.toString(10):  1e+21\nn.toString(8):  154327115334273650000000\nn.toString(2):  1101100011010111001001101011011100010111011110101000000000000000000000\nn.toString(16):  3635c9adc5dea00000\nn.toFixed():  1e+21\nn.toFixed(0):  1e+21\nn.toFixed(2):  1e+21\nn.toFixed(5):  1e+21\nn.toFixed(20):  1e+21\nRangeError: The number of fractional digits is out of range\nRangeError: The number of fractional digits is out of range\nn.toExponential():  1e+21\nn.toExponential(undefined):  1e+21\nn.toExponential(2):  1.00e+21\nn.toExponential(5):  1.00000e+21\nn.toPrecision():  1e+21\nn.toPrecision(2):  1.0e+21\nn.toPrecision(5):  1.0000e+21\nn.toPrecision(20):  1.0000000000000000000e+21\n\nTest: 1.0000000000000001e21\nn.toString():  1.0000000000000001e+21\nn.toString(10):  1.0000000000000001e+21\nn.toString(8):  154327115334273650400000\nn.toString(2):  1101100011010111001001101011011100010111011110101000100000000000000000\nn.toString(16):  3635c9adc5dea20000\nn.toFixed():  1.0000000000000001e+21\nn.toFixed(0):  1.0000000000000001e+21\nn.toFixed(2):  1.0000000000000001e+21\nn.toFixed(5):  1.0000000000000001e+21\nn.toFixed(20):  1.0000000000000001e+21\nRangeError: The number of fractional digits is out of range\nRangeError: The number of fractional digits is out of range\nn.toExponential():  1.0000000000000001e+21\nn.toExponential(undefined):  1.0000000000000001e+21\nn.toExponential(2):  1.00e+21\nn.toExponential(5):  1.00000e+21\nn.toPrecision():  1.0000000000000001e+21\nn.toPrecision(2):  1.0e+21\nn.toPrecision(5):  1.0000e+21\nn.toPrecision(20):  1.0000000000000001000e+21\n\nTest: -1.0000000000000001e21\nn.toString():  -1.0000000000000001e+21\nn.toString(10):  -1.0000000000000001e+21\nn.toString(8):  -154327115334273650400000\nn.toString(2):  -1101100011010111001001101011011100010111011110101000100000000000000000\nn.toString(16):  -3635c9adc5dea20000\nn.toFixed():  -1.0000000000000001e+21\nn.toFixed(0):  -1.0000000000000001e+21\nn.toFixed(2):  -1.0000000000000001e+21\nn.toFixed(5):  -1.0000000000000001e+21\nn.toFixed(20):  -1.0000000000000001e+21\nRangeError: The number of fractional digits is out of range\nRangeError: The number of fractional digits is out of range\nn.toExponential():  -1.0000000000000001e+21\nn.toExponential(undefined):  -1.0000000000000001e+21\nn.toExponential(2):  -1.00e+21\nn.toExponential(5):  -1.00000e+21\nn.toPrecision():  -1.0000000000000001e+21\nn.toPrecision(2):  -1.0e+21\nn.toPrecision(5):  -1.0000e+21\nn.toPrecision(20):  -1.0000000000000001000e+21\n\n");
