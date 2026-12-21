/*---
description: sm ecma_5/Function/Function-with-eval.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-ecma_5-shell.js, sm-shell.js]
flags: [noStrict]
---*/
/*
 * Any copyright is dedicated to the Public Domain.
 * http://creativecommons.org/licenses/publicdomain/
 */

assertEq(new Function(
            "eval('var foo = 915805');" +
            "return foo;"
         )(),
         915805);

assertEq(new Function(
            "eval('function foo() {" +
                      "return 915805;" +
                  "}');" +
            "return foo;"
         )()(),
         915805);

/******************************************************************************/

if (typeof reportCompare === "function")
    reportCompare(true, true);

print("Tests complete");

;__ce.end(undefined);
