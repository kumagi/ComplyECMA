/*---
description: chakracore es6/letconst_global_shadow_builtins.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

function print(x) { WScript.Echo(x+'') }

print(this.Math);

try {
    print(Math.PI);
} catch (e) {
    print(e);
}

try {
    print(Math);
} catch (e) {
    print(e);
}

let Math = { PIE: "delicious" };

print(this.Math);
print(this.Math.PI);
print(this.Math.PIE);
print(Math);
print(Math.PI);
print(Math.PIE);

print(this.JSON);

try {
    print(JSON.stringify);
} catch (e) {
    print(e);
}

try {
    print(JSON);
} catch (e) {
    print(e);
}

const JSON = { stringifize: "no dice" };

print(this.JSON);
print(this.JSON.stringify);
print(this.JSON.stringifize);
print(JSON);
print(JSON.stringify);
print(JSON.stringifize);

;__ce.end("[object Math]\nReferenceError: Use before declaration\nReferenceError: Use before declaration\n[object Math]\n3.141592653589793\nundefined\n[object Object]\nundefined\ndelicious\n[object JSON]\nReferenceError: Use before declaration\nReferenceError: Use before declaration\n[object JSON]\nfunction stringify() { [native code] }\nundefined\n[object Object]\nundefined\nno dice\n");
