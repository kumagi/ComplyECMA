/*---
description: chakracore EH/try1.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

// basic try/catch testcases

function verify(x,y)
{
    if(x != y)
        WScript.Echo("ERROR: " + x + " != " + y);
}

var objs = [5, undefined, 'c', "test", [1,2,3] ];

for(var i = 0; i < objs.length; ++i)
{
    // test #1: basic try/catch
    try
    {
        throw objs[i];
    }
    catch(a)
    {
        WScript.Echo("caught " + a);
        verify(a, objs[i]);
    }

    // test #2: try/finally within a try/catch/finally
    try
    {
        try
        {
            throw objs[i];
        }
        finally
        {
            WScript.Echo("inner finally, i = " + i);
        }
    }
    catch(a)
    {
        WScript.Echo("caught " + a);
        verify(a, objs[i]);
    }
    finally
    {
        WScript.Echo("outer finally, i = " + i);
    }

    // test #3: more deeply nested try/catch/finally
    try
    {
        try
        {
            try
            {
                throw objs[i];
            }
            finally
            {
                WScript.Echo("finally #3, i = " + i);
            }
        }
        catch(a)
        {
            WScript.Echo("caught " + a);
            verify(a, objs[i]);
        }
        finally
        {
            WScript.Echo("finally #2, i = " + i);
            throw "another throw";
        }
    }
    catch(a)
    {
        WScript.Echo("caught " + a);
        verify(a, "another throw");
    }
}

;__ce.end("caught 5\ninner finally, i = 0\ncaught 5\nouter finally, i = 0\nfinally #3, i = 0\ncaught 5\nfinally #2, i = 0\ncaught another throw\ncaught undefined\ninner finally, i = 1\ncaught undefined\nouter finally, i = 1\nfinally #3, i = 1\ncaught undefined\nfinally #2, i = 1\ncaught another throw\ncaught c\ninner finally, i = 2\ncaught c\nouter finally, i = 2\nfinally #3, i = 2\ncaught c\nfinally #2, i = 2\ncaught another throw\ncaught test\ninner finally, i = 3\ncaught test\nouter finally, i = 3\nfinally #3, i = 3\ncaught test\nfinally #2, i = 3\ncaught another throw\ncaught 1,2,3\ninner finally, i = 4\ncaught 1,2,3\nouter finally, i = 4\nfinally #3, i = 4\ncaught 1,2,3\nfinally #2, i = 4\ncaught another throw\n");
