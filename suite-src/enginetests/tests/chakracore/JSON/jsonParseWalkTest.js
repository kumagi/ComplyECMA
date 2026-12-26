/*---
description: chakracore JSON/jsonParseWalkTest.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

WScript.Echo("-------Named Type Test Start------------------");
var obj = JSON.parse('{"2a":"foo"}', function(key, value){
    WScript.Echo(key, ':', value);
    return value;
});
WScript.Echo(obj["2a"]);
WScript.Echo("-------Named Type Test End--------------------");
WScript.Echo("-------Simple Numeral Type Test Start---------");
var obj2 = JSON.parse('{"2":"foo"}', function(key, value){
    WScript.Echo(key, ':', value);
    return value;
});
WScript.Echo(obj2["2"]);
WScript.Echo("-------Simple  Numeral Type Test End----------");
WScript.Echo("-------Complex Numeral Type Test Start--------");
var obj3 = JSON.parse('{"3":{"1":"foo"}}', function(key, value){
     WScript.Echo(key, ':', value);
    return value;
});
WScript.Echo(obj3["3"]);
WScript.Echo("-------Complex Numeral Type Test End----------");

;__ce.end("-------Named Type Test Start------------------\n2a : foo\n : [object Object]\nfoo\n-------Named Type Test End--------------------\n-------Simple Numeral Type Test Start---------\n2 : foo\n : [object Object]\nfoo\n-------Simple  Numeral Type Test End----------\n-------Complex Numeral Type Test Start--------\n1 : foo\n3 : [object Object]\n : [object Object]\n[object Object]\n-------Complex Numeral Type Test End----------\n");
