/*---
description: v8 mjsunit/harmony/disposable-stack-use-throws-if-disposed.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2025 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.
//
// Flags: --js-staging

let stack = new DisposableStack();
stack.dispose();
assertThrows(() => {stack.use(undefined)}, ReferenceError);

;__ce.end(undefined);
