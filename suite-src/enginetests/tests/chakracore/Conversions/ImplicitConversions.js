/*---
description: chakracore Conversions/ImplicitConversions.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

var toStrings;
var valueOfs;
var toStringCalled;
var valueOfCalled;

toStrings =
[
    {},
    function ()
    {
        toStringCalled = true;
        return {};
    },
    function ()
    {
        toStringCalled = true;
        return undefined;
    },
    function ()
    {
        toStringCalled = true;
        return "hi";
    }
];

valueOfs =
[
    {},
    function ()
    {
        valueOfCalled = true;
        return {};
    },
    function ()
    {
        valueOfCalled = true;
        return undefined;
    },
    function ()
    {
        valueOfCalled = true;
        return "hi";
    },
    function ()
    {
        valueOfCalled = true;
        return "1/1/1970 1:00 am";
    },
    function ()
    {
        valueOfCalled = true;
        return "84";
    },
    function ()
    {
        valueOfCalled = true;
        return 37;
    }
];

for (var ts in toStrings)
{
    for (var vo in valueOfs)
    {
        toStringCalled = false;
        valueOfCalled = false;

        var obj = { toString: toStrings[ts], valueOf: valueOfs[vo] };

        WScript.Echo("=== Implicit toString ===");
        try
        {
            WScript.Echo("" + obj);
        }
        catch (ex)
        {
            WScript.Echo("Got error:");
            WScript.Echo("    name:     " + ex.name);
            WScript.Echo("    message:  " + ex.message);
        }
        WScript.Echo("toString called:  " + (toStringCalled ? "yes" : "no"));
        WScript.Echo("valueOf called:   " + (valueOfCalled ? "yes" : "no"));

        WScript.Echo("=== Implicit valueOf ===");
        try
        {
            WScript.Echo(1 * obj);
        }
        catch (ex)
        {
            WScript.Echo("Got error:");
            WScript.Echo("    name:     " + ex.name);
            WScript.Echo("    message:  " + ex.message);
        }
        WScript.Echo("toString called:  " + (toStringCalled ? "yes" : "no"));
        WScript.Echo("valueOf called:   " + (valueOfCalled ? "yes" : "no"));
    }
}

;__ce.end("=== Implicit toString ===\nGot error:\n    name:     TypeError\n    message:  Object doesn't support this property or method\ntoString called:  no\nvalueOf called:   no\n=== Implicit valueOf ===\nGot error:\n    name:     TypeError\n    message:  Number expected\ntoString called:  no\nvalueOf called:   no\n=== Implicit toString ===\nGot error:\n    name:     TypeError\n    message:  Object doesn't support this property or method\ntoString called:  no\nvalueOf called:   yes\n=== Implicit valueOf ===\nGot error:\n    name:     TypeError\n    message:  Number expected\ntoString called:  no\nvalueOf called:   yes\n=== Implicit toString ===\nundefined\ntoString called:  no\nvalueOf called:   yes\n=== Implicit valueOf ===\nNaN\ntoString called:  no\nvalueOf called:   yes\n=== Implicit toString ===\nhi\ntoString called:  no\nvalueOf called:   yes\n=== Implicit valueOf ===\nNaN\ntoString called:  no\nvalueOf called:   yes\n=== Implicit toString ===\n1/1/1970 1:00 am\ntoString called:  no\nvalueOf called:   yes\n=== Implicit valueOf ===\nNaN\ntoString called:  no\nvalueOf called:   yes\n=== Implicit toString ===\n84\ntoString called:  no\nvalueOf called:   yes\n=== Implicit valueOf ===\n84\ntoString called:  no\nvalueOf called:   yes\n=== Implicit toString ===\n37\ntoString called:  no\nvalueOf called:   yes\n=== Implicit valueOf ===\n37\ntoString called:  no\nvalueOf called:   yes\n=== Implicit toString ===\nGot error:\n    name:     TypeError\n    message:  Object doesn't support this property or method\ntoString called:  yes\nvalueOf called:   no\n=== Implicit valueOf ===\nGot error:\n    name:     TypeError\n    message:  Number expected\ntoString called:  yes\nvalueOf called:   no\n=== Implicit toString ===\nGot error:\n    name:     TypeError\n    message:  Object doesn't support this property or method\ntoString called:  yes\nvalueOf called:   yes\n=== Implicit valueOf ===\nGot error:\n    name:     TypeError\n    message:  Number expected\ntoString called:  yes\nvalueOf called:   yes\n=== Implicit toString ===\nundefined\ntoString called:  no\nvalueOf called:   yes\n=== Implicit valueOf ===\nNaN\ntoString called:  no\nvalueOf called:   yes\n=== Implicit toString ===\nhi\ntoString called:  no\nvalueOf called:   yes\n=== Implicit valueOf ===\nNaN\ntoString called:  no\nvalueOf called:   yes\n=== Implicit toString ===\n1/1/1970 1:00 am\ntoString called:  no\nvalueOf called:   yes\n=== Implicit valueOf ===\nNaN\ntoString called:  no\nvalueOf called:   yes\n=== Implicit toString ===\n84\ntoString called:  no\nvalueOf called:   yes\n=== Implicit valueOf ===\n84\ntoString called:  no\nvalueOf called:   yes\n=== Implicit toString ===\n37\ntoString called:  no\nvalueOf called:   yes\n=== Implicit valueOf ===\n37\ntoString called:  no\nvalueOf called:   yes\n=== Implicit toString ===\nundefined\ntoString called:  yes\nvalueOf called:   no\n=== Implicit valueOf ===\nNaN\ntoString called:  yes\nvalueOf called:   no\n=== Implicit toString ===\nundefined\ntoString called:  yes\nvalueOf called:   yes\n=== Implicit valueOf ===\nNaN\ntoString called:  yes\nvalueOf called:   yes\n=== Implicit toString ===\nundefined\ntoString called:  no\nvalueOf called:   yes\n=== Implicit valueOf ===\nNaN\ntoString called:  no\nvalueOf called:   yes\n=== Implicit toString ===\nhi\ntoString called:  no\nvalueOf called:   yes\n=== Implicit valueOf ===\nNaN\ntoString called:  no\nvalueOf called:   yes\n=== Implicit toString ===\n1/1/1970 1:00 am\ntoString called:  no\nvalueOf called:   yes\n=== Implicit valueOf ===\nNaN\ntoString called:  no\nvalueOf called:   yes\n=== Implicit toString ===\n84\ntoString called:  no\nvalueOf called:   yes\n=== Implicit valueOf ===\n84\ntoString called:  no\nvalueOf called:   yes\n=== Implicit toString ===\n37\ntoString called:  no\nvalueOf called:   yes\n=== Implicit valueOf ===\n37\ntoString called:  no\nvalueOf called:   yes\n=== Implicit toString ===\nhi\ntoString called:  yes\nvalueOf called:   no\n=== Implicit valueOf ===\nNaN\ntoString called:  yes\nvalueOf called:   no\n=== Implicit toString ===\nhi\ntoString called:  yes\nvalueOf called:   yes\n=== Implicit valueOf ===\nNaN\ntoString called:  yes\nvalueOf called:   yes\n=== Implicit toString ===\nundefined\ntoString called:  no\nvalueOf called:   yes\n=== Implicit valueOf ===\nNaN\ntoString called:  no\nvalueOf called:   yes\n=== Implicit toString ===\nhi\ntoString called:  no\nvalueOf called:   yes\n=== Implicit valueOf ===\nNaN\ntoString called:  no\nvalueOf called:   yes\n=== Implicit toString ===\n1/1/1970 1:00 am\ntoString called:  no\nvalueOf called:   yes\n=== Implicit valueOf ===\nNaN\ntoString called:  no\nvalueOf called:   yes\n=== Implicit toString ===\n84\ntoString called:  no\nvalueOf called:   yes\n=== Implicit valueOf ===\n84\ntoString called:  no\nvalueOf called:   yes\n=== Implicit toString ===\n37\ntoString called:  no\nvalueOf called:   yes\n=== Implicit valueOf ===\n37\ntoString called:  no\nvalueOf called:   yes\n");
