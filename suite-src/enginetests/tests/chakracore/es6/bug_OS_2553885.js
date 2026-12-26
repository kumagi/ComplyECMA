/*---
description: chakracore es6/bug_OS_2553885.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
__ce.wantPass = true;
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

﻿if ('퓛'.localeCompare('\u1111\u1171\u11B6') != 0) { print(54491); }
print('PASS');
;__ce.end(undefined);
