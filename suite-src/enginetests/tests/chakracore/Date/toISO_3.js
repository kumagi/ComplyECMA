/*---
description: chakracore Date/toISO_3.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

runTest(new Date(-3260000000000000));
runTest(new Date(-860000000000000));
runTest(new Date(-62167219200001));
runTest(new Date(3260000000000000));
runTest(new Date(860000000000000));
runTest(new Date(-61167219200001));
runTest(new Date(-62140000000000));

function runTest(d)
{
    writeLine(d.toISOString());
    writeLine(d.toJSON());
}

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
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

;__ce.end("-101336-09-17T12:26:40.000Z\n-101336-09-17T12:26:40.000Z\n-025283-09-08T07:06:40.000Z\n-025283-09-08T07:06:40.000Z\n-000001-12-31T23:59:59.999Z\n-000001-12-31T23:59:59.999Z\n+105275-04-15T11:33:20.000Z\n+105275-04-15T11:33:20.000Z\n+029222-04-25T16:53:20.000Z\n+029222-04-25T16:53:20.000Z\n0031-09-09T01:46:39.999Z\n0031-09-09T01:46:39.999Z\n0000-11-11T00:53:20.000Z\n0000-11-11T00:53:20.000Z\n");
