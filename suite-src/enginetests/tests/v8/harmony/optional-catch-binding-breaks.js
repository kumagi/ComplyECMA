/*---
description: v8 mjsunit/harmony/optional-catch-binding-breaks.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2017 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

let state = 'initial';
x: try {
  throw new Error('caught');
  state = 'unreachable';
} catch {
  assertEquals(state, 'initial');
  state = 'caught';
  break x;
  state = 'unreachable';
}
assertEquals(state, 'caught');


state = 'initial';
x: try {
  throw new Error('caught');
  state = 'unreachable';
} catch {
  assertEquals(state, 'initial');
  state = 'caught';
  break x;
  state = 'unreachable';
} finally {
  assertEquals(state, 'caught');
  state = 'finally';
}
assertEquals(state, 'finally');


state = 'initial';
x: {
  y: try {
    throw new Error('caught');
    state = 'unreachable';
  } catch {
    assertEquals(state, 'initial');
    state = 'caught';
    break x;
    state = 'unreachable';
  } finally {
    assertEquals(state, 'caught');
    state = 'finally';
    break y;
    state = 'unreachable';
  }
  assertEquals(state, 'finally');
  state = 'after block';
}
assertEquals(state, 'after block');


do {
  try {
    throw new Error();
  } catch {
    break;
  }
  assertUnreachable();
} while(false);

;__ce.end(undefined);
