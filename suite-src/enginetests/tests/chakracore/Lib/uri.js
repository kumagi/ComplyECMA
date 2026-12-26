/*---
description: chakracore Lib/uri.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

// Ranges of valid hexadecimal characters
var v0 = 48, v9 = 57, vA = 65, vZ = 90, va = 97, vz = 122;

var nonHexWideCharValues =
[
    // These characters are just outside the boundaries for hexadecimal characters
    v0 - 1, v9 + 1,
    vA - 1, vZ + 1,
    va - 1, vz + 1,

    // Some of these non-ASCII characters may map to a hexadecimal digit. However, we still should not accept them since they
    // are not hexadecimal characters in the ASCII set.
    65296, 65297, 65298, 65299, 65300, 65301, 65302, 65303,
    65304, 65305, 65313, 65314, 65315, 65316, 65317, 65318,
    65345, 65346, 65347, 65348, 65349, 65350
];

writeLine("First character invalid in %-encoded URI component:");
for (var i in nonHexWideCharValues)
{
    var testResult = "    " + nonHexWideCharValues[i] + ": ";
    try
    {
        decodeURIComponent("%" + String.fromCharCode(nonHexWideCharValues[i]) + "0");
        testResult += "Fail (no exception)";
    }
    catch (ex)
    {
        testResult += "Pass (" + ex.name + ": " + ex.message + ")";
    }

    writeLine(testResult);
}
writeLine("");

writeLine("Second character invalid in %-encoded URI component:");
for (var i in nonHexWideCharValues)
{
    var testResult = "    " + nonHexWideCharValues[i] + ": ";
    try
    {
        decodeURIComponent("%0" + String.fromCharCode(nonHexWideCharValues[i]));
        testResult += "Fail (no exception)";
    }
    catch (ex)
    {
        testResult += "Pass (" + ex.name + ": " + ex.message + ")";
    }

    writeLine(testResult);
}
writeLine("");

// Helpers

function writeLine(str)
{
    WScript.Echo("" + str);
}

;__ce.end("First character invalid in %-encoded URI component:\n    47: Pass (URIError: The URI to be decoded is not a valid encoding)\n    58: Pass (URIError: The URI to be decoded is not a valid encoding)\n    64: Pass (URIError: The URI to be decoded is not a valid encoding)\n    91: Pass (URIError: The URI to be decoded is not a valid encoding)\n    96: Pass (URIError: The URI to be decoded is not a valid encoding)\n    123: Pass (URIError: The URI to be decoded is not a valid encoding)\n    65296: Pass (URIError: The URI to be decoded is not a valid encoding)\n    65297: Pass (URIError: The URI to be decoded is not a valid encoding)\n    65298: Pass (URIError: The URI to be decoded is not a valid encoding)\n    65299: Pass (URIError: The URI to be decoded is not a valid encoding)\n    65300: Pass (URIError: The URI to be decoded is not a valid encoding)\n    65301: Pass (URIError: The URI to be decoded is not a valid encoding)\n    65302: Pass (URIError: The URI to be decoded is not a valid encoding)\n    65303: Pass (URIError: The URI to be decoded is not a valid encoding)\n    65304: Pass (URIError: The URI to be decoded is not a valid encoding)\n    65305: Pass (URIError: The URI to be decoded is not a valid encoding)\n    65313: Pass (URIError: The URI to be decoded is not a valid encoding)\n    65314: Pass (URIError: The URI to be decoded is not a valid encoding)\n    65315: Pass (URIError: The URI to be decoded is not a valid encoding)\n    65316: Pass (URIError: The URI to be decoded is not a valid encoding)\n    65317: Pass (URIError: The URI to be decoded is not a valid encoding)\n    65318: Pass (URIError: The URI to be decoded is not a valid encoding)\n    65345: Pass (URIError: The URI to be decoded is not a valid encoding)\n    65346: Pass (URIError: The URI to be decoded is not a valid encoding)\n    65347: Pass (URIError: The URI to be decoded is not a valid encoding)\n    65348: Pass (URIError: The URI to be decoded is not a valid encoding)\n    65349: Pass (URIError: The URI to be decoded is not a valid encoding)\n    65350: Pass (URIError: The URI to be decoded is not a valid encoding)\n\nSecond character invalid in %-encoded URI component:\n    47: Pass (URIError: The URI to be decoded is not a valid encoding)\n    58: Pass (URIError: The URI to be decoded is not a valid encoding)\n    64: Pass (URIError: The URI to be decoded is not a valid encoding)\n    91: Pass (URIError: The URI to be decoded is not a valid encoding)\n    96: Pass (URIError: The URI to be decoded is not a valid encoding)\n    123: Pass (URIError: The URI to be decoded is not a valid encoding)\n    65296: Pass (URIError: The URI to be decoded is not a valid encoding)\n    65297: Pass (URIError: The URI to be decoded is not a valid encoding)\n    65298: Pass (URIError: The URI to be decoded is not a valid encoding)\n    65299: Pass (URIError: The URI to be decoded is not a valid encoding)\n    65300: Pass (URIError: The URI to be decoded is not a valid encoding)\n    65301: Pass (URIError: The URI to be decoded is not a valid encoding)\n    65302: Pass (URIError: The URI to be decoded is not a valid encoding)\n    65303: Pass (URIError: The URI to be decoded is not a valid encoding)\n    65304: Pass (URIError: The URI to be decoded is not a valid encoding)\n    65305: Pass (URIError: The URI to be decoded is not a valid encoding)\n    65313: Pass (URIError: The URI to be decoded is not a valid encoding)\n    65314: Pass (URIError: The URI to be decoded is not a valid encoding)\n    65315: Pass (URIError: The URI to be decoded is not a valid encoding)\n    65316: Pass (URIError: The URI to be decoded is not a valid encoding)\n    65317: Pass (URIError: The URI to be decoded is not a valid encoding)\n    65318: Pass (URIError: The URI to be decoded is not a valid encoding)\n    65345: Pass (URIError: The URI to be decoded is not a valid encoding)\n    65346: Pass (URIError: The URI to be decoded is not a valid encoding)\n    65347: Pass (URIError: The URI to be decoded is not a valid encoding)\n    65348: Pass (URIError: The URI to be decoded is not a valid encoding)\n    65349: Pass (URIError: The URI to be decoded is not a valid encoding)\n    65350: Pass (URIError: The URI to be decoded is not a valid encoding)\n\n");
