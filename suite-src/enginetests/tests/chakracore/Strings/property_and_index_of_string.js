/*---
description: chakracore Strings/property_and_index_of_string.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
__ce.wantPass = true;
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

// Number tests



var tests = 
[
    {
        name: "Assignment to a property on a string without a setter in sloppy mode should be ignored",
        body: function ()
        {
            var str = "x";
            str.a = 12;
            assert.areEqual(undefined, str.a);
        }
    },
    {
        name: "Assignment to a property on a string without a setter in strict mode should throw an error",
        body: function ()
        {
            var str = "x";
            assert.throws(function() { "use strict"; str.a = 1; }, TypeError, "Assigning to a property of a number should throw a TypeError.", "Assignment to read-only properties is not allowed in strict mode");
        }
    },
    {
        name: "Assignment to a property on a string without a setter in sloppy mode should be ignored",
        body: function ()
        {
            var str = "x";
            str['a'] = 12;
            assert.areEqual(undefined, str.a);
        }
    },
    {
        name: "Assignment to a property on a string without a setter in strict mode should throw an error",
        body: function ()
        {
            var str = "x";
            assert.throws(function() { "use strict"; str['a'] = 1; }, TypeError, "Assigning to a property of a number should throw a TypeError.", "Assignment to read-only properties is not allowed in strict mode");
        }
    },
    {
        name: "Assignment to an index on a string without a setter in sloppy mode should be ignored",
        body: function ()
        {
            var str = "x";
            str[66] = 12;
            assert.areEqual(undefined, str.a);
        }
    },
    {
        name: "Assignment to an index on a string without a setter in strict mode should throw an error",
        body: function ()
        {
            var str = "x";
            assert.throws(function() { "use strict"; str[66] = 1; }, TypeError, "Assigning to a property of a number should throw a TypeError.", "Assignment to read-only properties is not allowed in strict mode");
        }
    },
];

testRunner.runTests(tests, { verbose: WScript.Arguments[0] != "summary" });

;__ce.end(undefined);
