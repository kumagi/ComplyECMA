/*---
description: chakracore Closures/bug_OS_10735999.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
__ce.wantPass = true;
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

function test0() {
    var obj1 = {};
    var func0 = function () {
        if (true) {
            function func5() {
                return function () {
                    (function () {
                        func5;
                    });
                }();
            }
            with ({}) {
                argMath2 = func5.call(obj1);
            }
        }
    };
    func0();
}
test0();
WScript.Echo('pass');

;__ce.end(undefined);
