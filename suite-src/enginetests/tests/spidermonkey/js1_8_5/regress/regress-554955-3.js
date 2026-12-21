/*---
description: sm js1_8_5/regress/regress-554955-3.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-js1_8_5-shell.js, sm-shell.js]
flags: [noStrict]
---*/
/* -*- indent-tabs-mode: nil; js-indent-level: 4 -*- */
/*
 * Any copyright is dedicated to the Public Domain.
 * http://creativecommons.org/licenses/publicdomain/
 */

function f(s) {
    eval(s);
    return function(a) {
        with({}) {}; // repel JägerMonkey
        eval(a);
        {
            let c = 3;
            return b;
        };
    };
}

var b = 1;
var g1 = f("");
var g2 = f("var b = 2;");

/* Call the lambda once, caching a reference to the global b. */
g1('');

/* 
 * If this call sees the above cache entry, then it will erroneously use the
 * global b.
 */
assertEq(g2(''), 2);

reportCompare(true, true);

;__ce.end(undefined);
