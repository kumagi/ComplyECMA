/*---
description: sm js1_8_5/regress/regress-640075.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-js1_8_5-shell.js, sm-shell.js]
flags: [onlyStrict]
---*/
/* -*- indent-tabs-mode: nil; js-indent-level: 4 -*- */
/*
 * Any copyright is dedicated to the Public Domain.
 * http://creativecommons.org/licenses/publicdomain/
 */

"use strict";
try {
    eval("(function() { eval(); function eval() {} })");
    assertEq(0, 1);
} catch (e) {
    assertEq(e.name, "SyntaxError");
}

reportCompare(0, 0, "ok");

;__ce.end(undefined);
