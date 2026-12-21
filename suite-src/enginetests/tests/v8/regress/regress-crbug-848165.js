/*---
description: v8 mjsunit/regress/regress-crbug-848165.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2018 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

class cls0 {
  static get length(){ return 42; };
  static get [1](){ return 21; };
};
Object.defineProperty(cls0, "length", {value:'1'});

;__ce.end(undefined);
