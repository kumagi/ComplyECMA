/*---
description: sm ecma_3/FunExpr/fe-001.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-shell.js]
flags: [noStrict]
---*/
/* -*- indent-tabs-mode: nil; js-indent-level: 4 -*-
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */


if (1) function f() {return 1;}
if (0) function f() {return 0;}

function test()
{
  enterFunc ("test");

  printStatus ("Function Expression Statements basic test.");
   
  reportCompare (1, f(), "Both functions were defined.");
   
  exitFunc ("test");
}

test();

;__ce.end(undefined);
