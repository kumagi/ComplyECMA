/*---
description: chakracore Regex/Bug14859460.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
__ce.wantPass = true;
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------



let tests = [
    {
        name: "repro",
        body: function() {
            assert.isTrue((/^(c|ctrl|control)$/i).test('Ctrl'));
        }
    },
    {
        name: "no repro",
        body: function() {
            assert.isTrue((/^(c|ctrl|control)/i).test('Ctrl'));
        }
    }
];

testRunner.runTests(tests, { verbose: WScript.Arguments[0] != "summary" });

;__ce.end(undefined);
