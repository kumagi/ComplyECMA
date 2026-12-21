/*---
description: sm ecma_6/LexicalEnvironment/with-global-ignores-global-let-variables.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-ecma_6-shell.js, sm-ecma_6-LexicalEnvironment-shell.js, sm-shell.js]
flags: [noStrict]
---*/
// Any copyright is dedicated to the Public Domain.
// http://creativecommons.org/licenses/publicdomain/

let v = "global-v";

function f(v, global)
{
  with (global)
    return v;
}

// Don't use assertEq because it triggers tbpl error-highlighting false
// positives.  When this test isn't fails-if, just use assertEq directly.
var AssertEq = typeof reportCompare === "function"
             ? (act, exp, msg) => reportCompare(exp, act, msg)
             : assertEq;

AssertEq(f("argument-v", this), "argument-v",
         "let-var shouldn't appear in global for |with| purposes");

if (typeof reportCompare === "function")
  reportCompare(true, true);

print("Tests complete");

;__ce.end(undefined);
