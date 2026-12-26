/*---
description: chakracore Optimizer/test147.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
__ce.wantPass = true;
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

function leaf() {
    return 100;
}
var func0 = function (argMath0 = new Array()) {
    for (var i=0;i<100;i++) {
        argMath0 %= leaf.call() ? ary.push(Object(), argMath0--) : prop1;
        '#'.concat(ary.push(argMath0--));
    }
};
var ary = Array();
func0();
func0();
func0();
print("passed")
;__ce.end(undefined);
