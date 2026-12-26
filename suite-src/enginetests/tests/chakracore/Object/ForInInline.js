/*---
description: chakracore Object/ForInInline.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

var obj = { a: 1, b: 2, c:3 };
var obj2 = { d: 1, e: 2, f:3 };
var obj3 = { g: 1, h: 2, i:3 };
var obj4 = { j: 1, k: 2, l:3 };

var inlinee = function() { return ""; };
function func(obj, obj2, obj3, obj4)
{
    for (var s in obj) {
        WScript.Echo("outter " + s);
        forin_inlinee(obj2, obj3);
    }
    forin4(obj, obj2, obj3, obj4);
}

function forin_inlinee(obj2, obj3)
{
    for (var s in obj2) {
        WScript.Echo("inner " + s);
        forin_inlinee2(obj3);
    }
}
function forin_inlinee2(obj3)
{
    for (var s in obj3) {
        WScript.Echo("inner3 " + s);
    }
}

function forin4(obj, obj2, obj3, obj4)
{
    for (var s in obj) {
        for (var s1 in obj2) {
            for (var s2 in obj3) {
                for (var s3 in obj4) {
                    WScript.Echo(inlinee() + s + s1 + s2 + s3);
                }
            }
        }
    }
}

func(obj, obj2, obj3, obj4);
func(obj, obj2, obj3, obj4);
func(obj, obj2, obj3, obj4);
inlinee = function() { return " "; } // force a bailout
func(obj, obj2, obj3, obj4);



;__ce.end("outter a\ninner d\ninner3 g\ninner3 h\ninner3 i\ninner e\ninner3 g\ninner3 h\ninner3 i\ninner f\ninner3 g\ninner3 h\ninner3 i\noutter b\ninner d\ninner3 g\ninner3 h\ninner3 i\ninner e\ninner3 g\ninner3 h\ninner3 i\ninner f\ninner3 g\ninner3 h\ninner3 i\noutter c\ninner d\ninner3 g\ninner3 h\ninner3 i\ninner e\ninner3 g\ninner3 h\ninner3 i\ninner f\ninner3 g\ninner3 h\ninner3 i\nadgj\nadgk\nadgl\nadhj\nadhk\nadhl\nadij\nadik\nadil\naegj\naegk\naegl\naehj\naehk\naehl\naeij\naeik\naeil\nafgj\nafgk\nafgl\nafhj\nafhk\nafhl\nafij\nafik\nafil\nbdgj\nbdgk\nbdgl\nbdhj\nbdhk\nbdhl\nbdij\nbdik\nbdil\nbegj\nbegk\nbegl\nbehj\nbehk\nbehl\nbeij\nbeik\nbeil\nbfgj\nbfgk\nbfgl\nbfhj\nbfhk\nbfhl\nbfij\nbfik\nbfil\ncdgj\ncdgk\ncdgl\ncdhj\ncdhk\ncdhl\ncdij\ncdik\ncdil\ncegj\ncegk\ncegl\ncehj\ncehk\ncehl\nceij\nceik\nceil\ncfgj\ncfgk\ncfgl\ncfhj\ncfhk\ncfhl\ncfij\ncfik\ncfil\noutter a\ninner d\ninner3 g\ninner3 h\ninner3 i\ninner e\ninner3 g\ninner3 h\ninner3 i\ninner f\ninner3 g\ninner3 h\ninner3 i\noutter b\ninner d\ninner3 g\ninner3 h\ninner3 i\ninner e\ninner3 g\ninner3 h\ninner3 i\ninner f\ninner3 g\ninner3 h\ninner3 i\noutter c\ninner d\ninner3 g\ninner3 h\ninner3 i\ninner e\ninner3 g\ninner3 h\ninner3 i\ninner f\ninner3 g\ninner3 h\ninner3 i\nadgj\nadgk\nadgl\nadhj\nadhk\nadhl\nadij\nadik\nadil\naegj\naegk\naegl\naehj\naehk\naehl\naeij\naeik\naeil\nafgj\nafgk\nafgl\nafhj\nafhk\nafhl\nafij\nafik\nafil\nbdgj\nbdgk\nbdgl\nbdhj\nbdhk\nbdhl\nbdij\nbdik\nbdil\nbegj\nbegk\nbegl\nbehj\nbehk\nbehl\nbeij\nbeik\nbeil\nbfgj\nbfgk\nbfgl\nbfhj\nbfhk\nbfhl\nbfij\nbfik\nbfil\ncdgj\ncdgk\ncdgl\ncdhj\ncdhk\ncdhl\ncdij\ncdik\ncdil\ncegj\ncegk\ncegl\ncehj\ncehk\ncehl\nceij\nceik\nceil\ncfgj\ncfgk\ncfgl\ncfhj\ncfhk\ncfhl\ncfij\ncfik\ncfil\noutter a\ninner d\ninner3 g\ninner3 h\ninner3 i\ninner e\ninner3 g\ninner3 h\ninner3 i\ninner f\ninner3 g\ninner3 h\ninner3 i\noutter b\ninner d\ninner3 g\ninner3 h\ninner3 i\ninner e\ninner3 g\ninner3 h\ninner3 i\ninner f\ninner3 g\ninner3 h\ninner3 i\noutter c\ninner d\ninner3 g\ninner3 h\ninner3 i\ninner e\ninner3 g\ninner3 h\ninner3 i\ninner f\ninner3 g\ninner3 h\ninner3 i\nadgj\nadgk\nadgl\nadhj\nadhk\nadhl\nadij\nadik\nadil\naegj\naegk\naegl\naehj\naehk\naehl\naeij\naeik\naeil\nafgj\nafgk\nafgl\nafhj\nafhk\nafhl\nafij\nafik\nafil\nbdgj\nbdgk\nbdgl\nbdhj\nbdhk\nbdhl\nbdij\nbdik\nbdil\nbegj\nbegk\nbegl\nbehj\nbehk\nbehl\nbeij\nbeik\nbeil\nbfgj\nbfgk\nbfgl\nbfhj\nbfhk\nbfhl\nbfij\nbfik\nbfil\ncdgj\ncdgk\ncdgl\ncdhj\ncdhk\ncdhl\ncdij\ncdik\ncdil\ncegj\ncegk\ncegl\ncehj\ncehk\ncehl\nceij\nceik\nceil\ncfgj\ncfgk\ncfgl\ncfhj\ncfhk\ncfhl\ncfij\ncfik\ncfil\noutter a\ninner d\ninner3 g\ninner3 h\ninner3 i\ninner e\ninner3 g\ninner3 h\ninner3 i\ninner f\ninner3 g\ninner3 h\ninner3 i\noutter b\ninner d\ninner3 g\ninner3 h\ninner3 i\ninner e\ninner3 g\ninner3 h\ninner3 i\ninner f\ninner3 g\ninner3 h\ninner3 i\noutter c\ninner d\ninner3 g\ninner3 h\ninner3 i\ninner e\ninner3 g\ninner3 h\ninner3 i\ninner f\ninner3 g\ninner3 h\ninner3 i\n adgj\n adgk\n adgl\n adhj\n adhk\n adhl\n adij\n adik\n adil\n aegj\n aegk\n aegl\n aehj\n aehk\n aehl\n aeij\n aeik\n aeil\n afgj\n afgk\n afgl\n afhj\n afhk\n afhl\n afij\n afik\n afil\n bdgj\n bdgk\n bdgl\n bdhj\n bdhk\n bdhl\n bdij\n bdik\n bdil\n begj\n begk\n begl\n behj\n behk\n behl\n beij\n beik\n beil\n bfgj\n bfgk\n bfgl\n bfhj\n bfhk\n bfhl\n bfij\n bfik\n bfil\n cdgj\n cdgk\n cdgl\n cdhj\n cdhk\n cdhl\n cdij\n cdik\n cdil\n cegj\n cegk\n cegl\n cehj\n cehk\n cehl\n ceij\n ceik\n ceil\n cfgj\n cfgk\n cfgl\n cfhj\n cfhk\n cfhl\n cfij\n cfik\n cfil\n");
