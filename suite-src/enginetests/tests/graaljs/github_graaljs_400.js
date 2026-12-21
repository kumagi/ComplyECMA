/*---
description: graaljs github_graaljs_400.js
info: source=graaljs license=UPL-1.0 rev=0d3eadf1
includes: [host.js, graaljs.js]
flags: [noStrict]
---*/
/*
 * Copyright (c) 2021, 2021, Oracle and/or its affiliates. All rights reserved.
 * DO NOT ALTER OR REMOVE COPYRIGHT NOTICES OR THIS FILE HEADER.
 *
 * Licensed under the Universal Permissive License v 1.0 as shown at http://oss.oracle.com/licenses/upl.
 */



var array = new Uint32Array([2**31,0]);
array.sort();
assertSame(0, array[0]);
assertSame(2**31, array[1]);

;__ce.end(undefined);
