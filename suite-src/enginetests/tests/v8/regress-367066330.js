/*---
description: v8 mjsunit/regress-367066330.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict, async]
---*/
// Copyright 2024 the V8 project authors. All rights reserved.

import('data:text/javascript,export function v4(){}');
Array.prototype.__defineSetter__(0, function (value) {});

;__ce.end(undefined, $DONE);
