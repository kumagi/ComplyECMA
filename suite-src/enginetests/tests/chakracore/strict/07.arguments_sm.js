/*---
description: chakracore strict/07.arguments_sm.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

function write(v) { WScript.Echo(v + ""); }

var scenario = [
    ["Assign to Arguments", "arguments=1"],
    ["Post ++   Arguments", "arguments++"],
    ["Post --   Arguments", "arguments--"],
    ["Pre  ++   Arguments", "++arguments"],
    ["Pre  --   Arguments", "--arguments"]
];

var count = 0;

(function test1() {
    write("Changing Arguments...");

    for (var i=0;i<scenario.length;++i) {
        var str = "function f" + i + "() { 'use strict'; " + scenario[i][1] + "; }";
        try {
            eval(str);
        } catch (e) {
            write("Exception: " + str + " :: " + scenario[i][0]);
            continue;
        }
        write("Return: " + str + " :: " + scenario[i][0]);
    }
})();

;__ce.end("Changing Arguments...\nException: function f0() { 'use strict'; arguments=1; } :: Assign to Arguments\nException: function f1() { 'use strict'; arguments++; } :: Post ++   Arguments\nException: function f2() { 'use strict'; arguments--; } :: Post --   Arguments\nException: function f3() { 'use strict'; ++arguments; } :: Pre  ++   Arguments\nException: function f4() { 'use strict'; --arguments; } :: Pre  --   Arguments\n");
