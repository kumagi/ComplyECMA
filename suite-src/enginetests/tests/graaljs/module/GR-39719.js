/*---
description: graaljs module/GR-39719.mjs
info: source=graaljs license=UPL-1.0 rev=0d3eadf1
includes: [host.js, graaljs.js]
flags: [module, async]
---*/
import "./complyecma-setup_FIXTURE.js";
/*
 * Copyright (c) 2022, 2022, Oracle and/or its affiliates. All rights reserved.
 * DO NOT ALTER OR REMOVE COPYRIGHT NOTICES OR THIS FILE HEADER.
 *
 * Licensed under the Universal Permissive License v 1.0 as shown at http://oss.oracle.com/licenses/upl.
 */

/**
 * [GR-39719] Active module resolution is confused by block scopes.
 */

{
    const answer = 42;
    Promise.resolve(function() {
        return answer;
    });
    import('./module-GR-38391import_FIXTURE.js');
}

;__ce.end(undefined, $DONE);
