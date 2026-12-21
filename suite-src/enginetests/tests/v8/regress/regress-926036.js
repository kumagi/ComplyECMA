/*---
description: v8 mjsunit/regress/regress-926036.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2019 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

assertThrows("async() => { for await (var a ;;) {} }", SyntaxError);

;__ce.end(undefined);
