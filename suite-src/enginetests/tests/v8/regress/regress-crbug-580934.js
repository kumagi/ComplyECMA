/*---
description: v8 mjsunit/regress/regress-crbug-580934.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [onlyStrict]
---*/
// Copyright 2016 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

"use strict";
{
  let one = () => {
    return "example.com";
  };

  let two = () => {
    return one();
  };

  assertEquals("example.com", two());
}

;__ce.end(undefined);
