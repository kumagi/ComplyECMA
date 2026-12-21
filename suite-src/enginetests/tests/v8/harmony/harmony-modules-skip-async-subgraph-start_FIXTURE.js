// Copyright 2021 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.


import "./harmony-modules-skip-async-subgraph-1_FIXTURE.js"
import "./harmony-modules-skip-async-subgraph-2_FIXTURE.js"
import "./harmony-modules-skip-async-subgraph-x_FIXTURE.js"

if (globalThis.test_order === undefined) {
  globalThis.test_order = [];
}
globalThis.test_order.push('start');
