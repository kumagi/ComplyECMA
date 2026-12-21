/*---
description: v8 mjsunit/regress/regress-v8-12688.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict, async]
---*/
// Copyright 2022 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

var yield;
({p: yield} = class {
  q = () => 42;
});

var yield;
({p: yield} = class {
  q = (a) => 42;
});

var yield;
({p: yield} = class {
  q = a => 42;
});

var yield;
({p: yield} = class {
  q = async a => 42;
});

var yield;
({p: yield} = class {
  q = async (a) => 42;
});

var yield;
({p: yield} = class {
  q = async () => 42;
});

;__ce.end(undefined, $DONE);
