/*---
description: chakracore Number/toUint16.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

function write(v) { WScript.Echo(v + ""); }

write(String.fromCharCode(0).charCodeAt(0));
write(String.fromCharCode(-0).charCodeAt(0));

write(String.fromCharCode(4294967295).charCodeAt(0));
write(String.fromCharCode(4294967294).charCodeAt(0));
write(String.fromCharCode(-4294967295).charCodeAt(0));
write(String.fromCharCode(-4294967294).charCodeAt(0));

write(String.fromCharCode(Math.pow(2,31)-2).charCodeAt(0));
write(String.fromCharCode(Math.pow(2,31)-1).charCodeAt(0));
write(String.fromCharCode(Math.pow(2,31)).charCodeAt(0));
write(String.fromCharCode(Math.pow(2,31)+1).charCodeAt(0));
write(String.fromCharCode(Math.pow(2,31)+2).charCodeAt(0));

write(String.fromCharCode(-Math.pow(2,31)-2).charCodeAt(0));
write(String.fromCharCode(-Math.pow(2,31)-1).charCodeAt(0));
write(String.fromCharCode(-Math.pow(2,31)).charCodeAt(0));
write(String.fromCharCode(-Math.pow(2,31)+1).charCodeAt(0));
write(String.fromCharCode(-Math.pow(2,31)+2).charCodeAt(0));

write(String.fromCharCode(Math.pow(2,32)-2).charCodeAt(0));
write(String.fromCharCode(Math.pow(2,32)-1).charCodeAt(0));
write(String.fromCharCode(Math.pow(2,32)).charCodeAt(0));
write(String.fromCharCode(Math.pow(2,32)+1).charCodeAt(0));
write(String.fromCharCode(Math.pow(2,32)+2).charCodeAt(0));

write(String.fromCharCode(-Math.pow(2,32)-2).charCodeAt(0));
write(String.fromCharCode(-Math.pow(2,32)-1).charCodeAt(0));
write(String.fromCharCode(-Math.pow(2,32)).charCodeAt(0));
write(String.fromCharCode(-Math.pow(2,32)+1).charCodeAt(0));
write(String.fromCharCode(-Math.pow(2,32)+2).charCodeAt(0));

;__ce.end("0\n0\n65535\n65534\n1\n2\n65534\n65535\n0\n1\n2\n65534\n65535\n0\n1\n2\n65534\n65535\n0\n1\n2\n65534\n65535\n0\n1\n2\n");
