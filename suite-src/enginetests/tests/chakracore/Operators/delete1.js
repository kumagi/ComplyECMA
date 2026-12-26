/*---
description: chakracore Operators/delete1.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

function write(v) { WScript.Echo(v + ""); }

var r;

function doEval(str) {    
    try {
        eval("r = " + str + ";  write(r);");
        write("No exception: " + str);
    } catch (e) {
        write("Exception " + str + ": " + e.message);
    }    
}

var consts = [
    "true", "false", "10", "10.12", '"hello"', "null", 
    "undefined", "new Object()", "new Number(10)", "new Boolean(true)", "new Date()", "new String('hello')",
    "new Function('return 10')", "new Array(10)"
];

// Delete constants
for (var i=0; i<consts.length; i++) {
    doEval("delete " + consts[i]);    
}
;__ce.end("true\nNo exception: delete true\ntrue\nNo exception: delete false\ntrue\nNo exception: delete 10\ntrue\nNo exception: delete 10.12\ntrue\nNo exception: delete \"hello\"\ntrue\nNo exception: delete null\nfalse\nNo exception: delete undefined\ntrue\nNo exception: delete new Object()\ntrue\nNo exception: delete new Number(10)\ntrue\nNo exception: delete new Boolean(true)\ntrue\nNo exception: delete new Date()\ntrue\nNo exception: delete new String('hello')\ntrue\nNo exception: delete new Function('return 10')\ntrue\nNo exception: delete new Array(10)\n");
