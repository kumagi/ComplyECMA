/*---
description: chakracore es6/letconst_global_shadow_accessor.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

function print(x) { WScript.Echo(x+''); }

Object.defineProperty(this, 'x', { configurable: true, get: function () { return undefined; } });

let x = 'let x';

Object.defineProperty(this, 'x', { value: 10 });

var desc = Object.getOwnPropertyDescriptor(this, 'x');

print(x);

for (var p in desc)
{
    print(p + ": " + desc[p]);
}


;__ce.end("let x\nvalue: 10\nwritable: false\nenumerable: false\nconfigurable: true\n");
