/*---
description: chakracore EH/try6.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

function foo(i)
{
    try
    {
        WScript.Echo("\t\tInner foo " + i);
        throw "thrown";
    }
    finally
    {
        WScript.Echo("\t\tFinally foo " + i);
        if (i == 0)
            return;
        else if (i == 1)
            throw 7;
    }
}

function bar(i)
{
    try
    {
        WScript.Echo("\tInner bar " + i);
        foo(i);
    }
    finally
    {
        WScript.Echo("\tFinally bar " + i);
    }
}

function foobaz(i)
{
    try
    {
        WScript.Echo("Inner foobaz " + i);
        bar(i);
    }
    catch(e)
    {
        WScript.Echo("Except foobaz " + i + " " + e);
    }
}

foobaz(0);
foobaz(1);
foobaz(2);

function testThrowInlining() {
    var y = function () {};
    Object.prototype["qfxhma"] = function qfxhma() {
        throw false;
    };
    function shapeyConstructor(waquaz) {
        qfxhma('');
        Object.defineProperty(this, "x", ({
                set :
                (function () {
                    var jqanki = y;
                })()
        }));
    }
    for (var a in[]) {
        try {
            shapeyConstructor(a);
        } catch (e) {
        }
    }
    qfxhma = y;
};
testThrowInlining();
testThrowInlining();

//Blue Bug 216103
function bar216103(a)
{
    var b=this.foo216103(a);
    return b;
}

function foo216103(a)
{
    switch(a)
    {
        case "en":
            return "english (passed)";
            break;

        case "de":
            return "german (passed)";
            break;

        default:
            throw "blah (passed)";
            break;
    }
}

try
{
    WScript.Echo(bar216103("en"));
}
catch(err)
{
    WScript.Echo(err);
}

function test() {
    var print = function () {
    };
    print(function a_indexing(fsznpi, kfoevo) {
        if (fsznpi.length == kfoevo) {
            return [eval("''++")];
        }
        var iewhao = a_indexing(fsznpi, kfoevo + 1);
        return 4;
    }([1], 0));
}
try{
  test();
}
catch(err){
  WScript.Echo(err)
};

;__ce.end("Inner foobaz 0\n\tInner bar 0\n\t\tInner foo 0\n\t\tFinally foo 0\n\tFinally bar 0\nInner foobaz 1\n\tInner bar 1\n\t\tInner foo 1\n\t\tFinally foo 1\n\tFinally bar 1\nExcept foobaz 1 7\nInner foobaz 2\n\tInner bar 2\n\t\tInner foo 2\n\t\tFinally foo 2\n\tFinally bar 2\nExcept foobaz 2 thrown\nenglish (passed)\nSyntaxError: Invalid left-hand side in assignment.\n");
