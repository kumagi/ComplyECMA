/*---
description: chakracore strict/16.catch_sm.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [onlyStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

"use strict";

function write(v) { WScript.Echo(v + ""); }

function exceptToString(ee) {
    if (ee instanceof TypeError) return "TypeError";
    if (ee instanceof ReferenceError) return "ReferenceError";
    if (ee instanceof EvalError) return "EvalError";
    if (ee instanceof SyntaxError) return "SyntaxError";
    return "Unknown Error";
}

(function Test1() {
    var str = "catch stmt having arguments as identifier";
        
    try {
        eval("try {} catch (arguments) {}");
    } catch (e) {
        write("Exception: " + str + " " + exceptToString(e));
        return;
    }
    write("Return: " + str);
})();

(function Test2() {
    var str = "catch stmt having eval as identifier";
        
    try {
        eval("try {} catch (eval) {}");
    } catch (e) {
        write("Exception: " + str + " " + exceptToString(e));
        return;
    }
    write("Return: " + str);
})();

;__ce.end("Exception: catch stmt having arguments as identifier SyntaxError\nException: catch stmt having eval as identifier SyntaxError\n");
