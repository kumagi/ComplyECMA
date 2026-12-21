/*---
description: graaljs module/import_syntax.mjs
info: source=graaljs license=UPL-1.0 rev=0d3eadf1
includes: [host.js, graaljs.js]
flags: [module, async]
---*/
import "./complyecma-setup_FIXTURE.js";
/*
 * Copyright (c) 2024, 2024, Oracle and/or its affiliates. All rights reserved.
 * DO NOT ALTER OR REMOVE COPYRIGHT NOTICES OR THIS FILE HEADER.
 *
 * Licensed under the Universal Permissive License v 1.0 as shown at http://oss.oracle.com/licenses/upl.
 */

import { one as eins } from "./fixtures-export_name_FIXTURE.js";
import { 'onePlusOne' as zwei } from "./fixtures-export_name_FIXTURE.js";
import { "onePlusTwo" as drei } from "./fixtures-export_name_FIXTURE.js";

if (eins + zwei + drei !== 6) throw new Error();

;__ce.end(undefined, $DONE);
