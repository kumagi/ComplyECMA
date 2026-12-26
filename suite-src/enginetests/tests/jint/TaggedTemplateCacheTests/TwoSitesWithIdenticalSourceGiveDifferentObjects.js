/*---
description: jint TaggedTemplateCacheTests::TwoSitesWithIdenticalSourceGiveDifferentObjects
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function t(s) { return s; } checkEval(t`x` === t`x`, "false");

;__ce.end(undefined);
