/*---
description: chakracore Object/toString1.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

function write(v) { WScript.Echo(v); }

write(null);
write(undefined);
write(10);
write(1.24);
write(true);
write(false);
var o = new Object()
write(o);

write(Object.prototype.toString.apply(null));
write(Object.prototype.toString.apply(undefined));
;__ce.end("null\nundefined\n10\n1.24\ntrue\nfalse\n[object Object]\n[object Null]\n[object Undefined]\n");
