/*---
description: jit basic/bug616170.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
/* Don't trip bogus assert. */

function e()
{
    try
    {
        var t = undefined;
    }
    catch (e)
    {
        var t = null;
    }
    while (t && (t.tagName.toUpperCase() != "BODY"))
        continue;
}
for (var i = 0; i < 20; i++)
  e();

;__ce.end(undefined);
