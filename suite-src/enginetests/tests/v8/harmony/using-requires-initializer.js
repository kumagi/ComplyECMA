/*---
description: v8 mjsunit/harmony/using-requires-initializer.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2025 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.
//
// Flags: --js-staging

assertThrows(() => Function('using x'), SyntaxError);
assertThrows(() => Function('using x, y = null'), SyntaxError);
assertThrows(() => Function('await using x'), SyntaxError);
assertThrows(() => Function('await using x, y = null'), SyntaxError);

;__ce.end(undefined);
