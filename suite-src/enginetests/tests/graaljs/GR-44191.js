/*---
description: graaljs GR-44191.js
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



var array = [...[1,2,3,4]];
array.splice(1, 0, 5, 6);
assertSameContent([1,5,6,2,3,4], array);

array = [...[1,2,3,4],,];
array.splice(1, 0, 5, 6);
assertSameContent([1,5,6,2,3,4,,], array);

;__ce.end(undefined);
