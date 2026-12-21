/*---
description: sm ecma_3/RegExp/regress-28686.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-ecma_3-RegExp-shell.js, sm-shell.js]
flags: [noStrict]
---*/
/* -*- tab-width: 8; indent-tabs-mode: nil; js-indent-level: 4 -*-
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */


test();

function test()
{   
  enterFunc ("test");

  printBugNumber (28686);
   
  var str = 'foo "bar" baz';
  reportCompare ('foo \\"bar\\" baz', str.replace(/([\'\"])/g, "\\$1"),
		 "str.replace failed.");
   
  exitFunc ("test");
   
}

;__ce.end(undefined);
