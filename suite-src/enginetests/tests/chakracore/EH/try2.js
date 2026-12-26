/*---
description: chakracore EH/try2.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

// basic try/catch testcases, including functions

function print(x)
{
        WScript.Echo(x);
}

function f(n, str)
{
        try
        {
                if(n == 0)
                        throw str;
                else
                        f(n-1, str);
        }
        finally
        {
                print("f(" + n + "): " + str);
        }
}

try
{
        f(10, "test 1");
}
catch(a)
{
        print(a);
}

try {
    throw "Hello";
}
catch (e)
{
    with({}) { print(e); }
}

var d = {toISOString:1,toJSON:Date.prototype.toJSON};
try {
        d.toJSON()
}
catch(e)
{
    with({})
    {
        print(e);
    }
}

var a = "global";
try
{ 
  throw "abc";
}
catch(e)
{
  eval("var a = 'catch-local';")
}
print(a);


;__ce.end("f(0): test 1\nf(1): test 1\nf(2): test 1\nf(3): test 1\nf(4): test 1\nf(5): test 1\nf(6): test 1\nf(7): test 1\nf(8): test 1\nf(9): test 1\nf(10): test 1\ntest 1\nHello\nTypeError: The value of the property 'toISOString' is not a Function object\ncatch-local\n");
