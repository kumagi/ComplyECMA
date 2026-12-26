/*---
description: chakracore Error/errorNum.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

function write(v) { WScript.Echo(v + ""); }

try
{
    x = random();
}
catch ( e )
{
    write(e.number + " " + e.message);
}

try
{
    throwException();
}
catch ( e )
{
    write(e.number + " " + e.message);
}

try {
    var astr = new AString();
}
catch(e) {
    write(e.number + " " + e.message);
}

try
{
    eval("function u\u3000n01() { return 3; }");
}
catch ( e )
{
    write(e.number + " " + e.message);
}

try
{
    var d = new Date();
    d.setHours();
}
catch ( e )
{
    write(e.number + " " + e.message);
}

try
{
    sTmp = encodeURI(String.fromCharCode(0xD800));
}
catch ( e )
{
    write(e.number + " " + e.message);
}

try
{
    sTmp = decodeURI("%");
}
catch ( e )
{
    write(e.number + " " + e.message);
}

try
{
    var data = "AABBCCDD";
    var exp = new RegExp("(?{ $a = 3+$b })");
    res = data.match(exp);
}
catch (e)
{
    write(e.number + " " + e.message);
}

try
{
    var data = "foo";
    var exp = new RegExp("(in","i");
    res = data.match(exp);
}
catch (e)
{
    write(e.number + " " + e.message);
}

try
{
    var numvar = new Number(10.12345);
    var res = numvar.toPrecision(0);
}
catch (e)
{
    write(e.number + " " + e.message);
}

try
{
    var exp = new RegExp("[z-a]","i");
}
catch (e)
{
    write(e.number + " " + e.message);
}

try
{
    eval("var u\u200Cn01 = 14;");
}
catch (e)
{
    write(e.number + " " + e.message);
}


;__ce.end("-2146823279 'random' is not defined\n-2146823279 'throwException' is not defined\n-2146823279 'AString' is not defined\n-2146827283 Expected '('\n-2146823264 The URI to be encoded contains an invalid character\n-2146823263 The URI to be decoded is not a valid encoding\n-2146823270 Unexpected quantifier\n-2146823268 Expected ')' in regular expression\n-2146823261 The precision is out of range\n-2146823267 Invalid range in character set\n");
