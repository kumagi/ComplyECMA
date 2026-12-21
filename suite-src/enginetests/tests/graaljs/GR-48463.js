/*---
description: graaljs GR-48463.js
info: source=graaljs license=UPL-1.0 rev=0d3eadf1
includes: [host.js, graaljs.js]
flags: [noStrict]
---*/
/*
 * Copyright (c) 2023, 2023, Oracle and/or its affiliates. All rights reserved.
 * DO NOT ALTER OR REMOVE COPYRIGHT NOTICES OR THIS FILE HEADER.
 *
 * Licensed under the Universal Permissive License v 1.0 as shown at http://oss.oracle.com/licenses/upl.
 */

/**
 * @option debug-builtin
 */



var array = new Uint8Array(8);
Debug.typedArrayDetachBuffer(array.buffer);

assertThrows(function() {
    Object.getOwnPropertyDescriptor(SharedArrayBuffer.prototype, 'byteLength').get.call(array);
}, TypeError);

assertSameContent([], Object.getOwnPropertyNames(array));

;__ce.end(undefined);
