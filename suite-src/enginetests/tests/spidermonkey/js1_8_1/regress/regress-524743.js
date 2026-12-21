/*---
description: sm js1_8_1/regress/regress-524743.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-js1_8_1-shell.js, sm-shell.js]
flags: [noStrict]
---*/
// |reftest| skip-if((isDebugBuild&&!xulRuntime.shell)||Android)  -- hang
// Any copyright is dedicated to the Public Domain.
// http://creativecommons.org/licenses/publicdomain/

if (typeof gczeal != 'undefined' && typeof gc != 'undefined') {
    try
    {
        gczeal(2);
        var obj = {};
        for (var i = 0; i < 50; i++) {
            obj["_" + i] = 0;
            gc();
        }
    }
    catch(ex)
    {
    }
    gczeal(0);
}
reportCompare("no assertion failure", "no assertion failure", "bug 524743");

;__ce.end(undefined);
