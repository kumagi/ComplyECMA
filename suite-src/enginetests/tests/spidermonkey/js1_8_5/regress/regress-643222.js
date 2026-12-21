/*---
description: sm js1_8_5/regress/regress-643222.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-js1_8_5-shell.js, sm-shell.js]
flags: [noStrict]
---*/
/* -*- indent-tabs-mode: nil; js-indent-level: 4 -*- */
/*
 * Any copyright is dedicated to the Public Domain.
 * http://creativecommons.org/licenses/publicdomain/
 */

/* This shouldn't trigger an assertion. */
(function () {
    eval("var x=delete(x)")
})();

reportCompare(0, 0, "ok");

;__ce.end(undefined);
