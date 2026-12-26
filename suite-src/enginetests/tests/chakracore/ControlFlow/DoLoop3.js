/*---
description: chakracore ControlFlow/DoLoop3.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

var i = 0;
function f()
{
    WScript.Echo("condition, i = " + i);
    return i < 10;
}

WScript.Echo("--- test 1 ---");
do
{
    ++i;
    if(i > 5)
        continue;
    WScript.Echo("after continue: " + i++);
} while(f());

i = 0;

WScript.Echo("--- test 2 ---");
do
{
    switch(i++)
    {
        case 0:
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
            continue;
        default:
            WScript.Echo("default");

        case 9:
            break;
    }
} while(f());
WScript.Echo("done");

;__ce.end("--- test 1 ---\nafter continue: 1\ncondition, i = 2\nafter continue: 3\ncondition, i = 4\nafter continue: 5\ncondition, i = 6\ncondition, i = 7\ncondition, i = 8\ncondition, i = 9\ncondition, i = 10\n--- test 2 ---\ncondition, i = 1\ncondition, i = 2\ncondition, i = 3\ncondition, i = 4\ncondition, i = 5\ncondition, i = 6\ndefault\ncondition, i = 7\ndefault\ncondition, i = 8\ndefault\ncondition, i = 9\ncondition, i = 10\ndone\n");
