// Copyright 2019 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

import * as m1 from './harmony-modules-skip-1-top-level-await_FIXTURE.js';
import * as m2 from './harmony-modules-skip-3_FIXTURE.js';

export function life() {
  return m1.life();
}

export let stringlife = m2.stringlife;
