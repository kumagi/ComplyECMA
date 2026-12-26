/*---
description: chakracore es5/RegExpStrictDelete.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [onlyStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Copyright (c) ChakraCore Project Contributors. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

"use strict";

var props = Object.getOwnPropertyNames(RegExp);
props.sort();

for (var i = 0, len = props.length; i < len; i++) {
    var prop = props[i];
    if (prop === 'prototype')
        continue;
    try {
        WScript.Echo("Testing: delete RegExp[" + prop + "]");
        var result = delete RegExp[prop];
        if (result === false)
            WScript.Echo("Error: strict delete returned false");
    }
    catch (err) {
        if (!(err instanceof TypeError))
            WScript.Echo("Error: strict delete threw a non-TypeError: " + err);
    }
}

;__ce.end("Testing: delete RegExp[$&]\nTesting: delete RegExp[$']\nTesting: delete RegExp[$+]\nTesting: delete RegExp[$1]\nTesting: delete RegExp[$2]\nTesting: delete RegExp[$3]\nTesting: delete RegExp[$4]\nTesting: delete RegExp[$5]\nTesting: delete RegExp[$6]\nTesting: delete RegExp[$7]\nTesting: delete RegExp[$8]\nTesting: delete RegExp[$9]\nTesting: delete RegExp[$_]\nTesting: delete RegExp[$`]\nTesting: delete RegExp[index]\nTesting: delete RegExp[input]\nTesting: delete RegExp[lastMatch]\nTesting: delete RegExp[lastParen]\nTesting: delete RegExp[leftContext]\nTesting: delete RegExp[length]\nTesting: delete RegExp[name]\nTesting: delete RegExp[rightContext]\n");
