/*---
description: sm js1_8_5/regress/regress-672892.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-js1_8_5-shell.js, sm-shell.js]
flags: [noStrict]
---*/
// Any copyright is dedicated to the Public Domain.
// http://creativecommons.org/licenses/publicdomain/

with (0)
    for (var b in 0)  // don't assert in parser
	;

reportCompare(0, 0, 'ok');

;__ce.end(undefined);
