/*---
description: chakracore JSON/cacheassert.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
__ce.wantPass = true;
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

JSON.stringify({}, [0]);                                                           
JSON.stringify({0: {}}, [0]);

print("Pass")

;__ce.end(undefined);
