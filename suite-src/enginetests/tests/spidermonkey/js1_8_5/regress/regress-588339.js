/*---
description: sm js1_8_5/regress/regress-588339.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-js1_8_5-shell.js, sm-shell.js]
flags: [noStrict]
---*/
({})
eval("{}")

/* Watch for crash. */
reportCompare(0, 0, "");

;__ce.end(undefined);
