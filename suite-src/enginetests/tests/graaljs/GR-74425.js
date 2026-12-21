/*---
description: graaljs GR-74425.js
info: source=graaljs license=UPL-1.0 rev=0d3eadf1
includes: [host.js, graaljs.js]
flags: [noStrict]
---*/
/*
 * Copyright (c) 2026, Oracle and/or its affiliates. All rights reserved.
 * DO NOT ALTER OR REMOVE COPYRIGHT NOTICES OR THIS FILE HEADER.
 *
 * Licensed under the Universal Permissive License v 1.0 as shown at http://oss.oracle.com/licenses/upl.
 */



var buf = new ArrayBuffer(8, {maxByteLength: 16});
new Uint8Array(buf).fill(1);
var buf2 = buf.transfer(4);
buf2.resize(8);
assertSameContent([1,1,1,1,0,0,0,0], new Uint8Array(buf2));

;__ce.end(undefined);
