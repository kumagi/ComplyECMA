/*---
description: v8 mjsunit/regress/regress-crbug-1415581.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2023 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

var proto = {};
function constr() {}
constr.prototype = proto;
obj = new constr();
proto[Symbol.toStringTag] = "foo";
assertEquals('[object foo]', obj.toString());

;__ce.end(undefined);
