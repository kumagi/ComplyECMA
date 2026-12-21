/*---
description: v8 mjsunit/es6/array-concat-strict-arguments.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2014 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

var args = (function(a, b, c) { "use strict"; return arguments; })(1,2,3);
args[Symbol.isConcatSpreadable] = true;
assertEquals([1, 2, 3, 1, 2, 3], [].concat(args, args));

Object.defineProperty(args, "length", { value: 6 });
assertEquals([1, 2, 3, , , ,], [].concat(args));

;__ce.end(undefined);
