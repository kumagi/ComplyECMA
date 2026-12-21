/*---
description: v8 mjsunit/regress/regress-533926191.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2026 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

const options = {
  get create_own_microtask_queue() {
    throw 'bonk!';
  }
};

this.Realm.create(options);

;__ce.end(undefined);
