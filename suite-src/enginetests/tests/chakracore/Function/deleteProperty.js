/*---
description: chakracore Function/deleteProperty.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
__ce.wantPass = true;
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

var l = (function () {
    function func_0() {
    }
    delete func_0.length;
    Object.defineProperty(Function.prototype, 'length', { writable: true });
    func_0.length = 'candy';
    return func_0.length;
}());

if (l === 'candy')
    WScript.Echo('pass')

;__ce.end(undefined);
