/*---
description: chakracore es5/hasItem.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

var echo = WScript.Echo;

function testHasItem(o, prop) {
    try {
        Object.defineProperty(o, prop, {
            get: function () { echo(" ", "FAIL: THIS SHOULD NOT BE CALLED"); },
            configurable: false,
            enumerable: false
        });
    } catch (e) {
        echo(" ", "pass", "...can not defineProperty...", "(" + prop + ")");
        return;
    }
    echo(" ", o.hasOwnProperty(prop) && !o.propertyIsEnumerable(prop) ? "pass" : "fail",
        "(" + prop + ")");
}

var objs = {
    "empty object": function () {
        return {};
    },

    "empty array": function () {
        return [];
    },

    "number object": function () {
        return new Number(123);
    },

    "string object": function () {
        return new String("test");
    },

    "Object": function () {
        return Object;
    },

    "global object": function () {
        return this;
    },

    "object with 1 property": function () {
        return {
            hello: "world"
        };
    },

    "object with many properties": function () {
        var o = {};
        for (var i = 0; i < 50; i++) {
            Object.defineProperty(o, "prop" + i, {
                value: "value" + i
            });
        }
        return o;
    },

    "object with accessor": function () {
        return {
            get hello() { return "world"; },
            0: "value0",
            1: "value1",
            2: "value2"
        };
    },

    "array": function () {
        return [0, 1, 2, 3];
    },

    "es5 array": function () {
        var o = [0, 1, 2, 3];
        Object.defineProperty(o, 1, {
            get: function() { return "getter1"; }
        });
        return o;
    },
};

var props = [
    "abc",
    -1,
    0,
    1,
    10,
    0xfffffffe,
    "x y",
    "x\u0000y",
    "x\u0000\u0000y"
];

for (var obj in objs) {
    echo("Test " + obj);
    for(var prop in props) {
        testHasItem(objs[obj](), props[prop]);
    }
}

;__ce.end("Test empty object\n  pass (abc)\n  pass (-1)\n  pass (0)\n  pass (1)\n  pass (10)\n  pass (4294967294)\n  pass (x y)\n  pass (xy)\n  pass (xy)\nTest empty array\n  pass (abc)\n  pass (-1)\n  pass (0)\n  pass (1)\n  pass (10)\n  pass (4294967294)\n  pass (x y)\n  pass (xy)\n  pass (xy)\nTest number object\n  pass (abc)\n  pass (-1)\n  pass (0)\n  pass (1)\n  pass (10)\n  pass (4294967294)\n  pass (x y)\n  pass (xy)\n  pass (xy)\nTest string object\n  pass (abc)\n  pass (-1)\n  pass ...can not defineProperty... (0)\n  pass ...can not defineProperty... (1)\n  pass (10)\n  pass (4294967294)\n  pass (x y)\n  pass (xy)\n  pass (xy)\nTest Object\n  pass (abc)\n  pass (-1)\n  pass (0)\n  pass (1)\n  pass (10)\n  pass (4294967294)\n  pass (x y)\n  pass (xy)\n  pass (xy)\nTest global object\n  pass (abc)\n  pass (-1)\n  pass (0)\n  pass (1)\n  pass (10)\n  pass (4294967294)\n  pass (x y)\n  pass (xy)\n  pass (xy)\nTest object with 1 property\n  pass (abc)\n  pass (-1)\n  pass (0)\n  pass (1)\n  pass (10)\n  pass (4294967294)\n  pass (x y)\n  pass (xy)\n  pass (xy)\nTest object with many properties\n  pass (abc)\n  pass (-1)\n  pass (0)\n  pass (1)\n  pass (10)\n  pass (4294967294)\n  pass (x y)\n  pass (xy)\n  pass (xy)\nTest object with accessor\n  pass (abc)\n  pass (-1)\n  pass (0)\n  pass (1)\n  pass (10)\n  pass (4294967294)\n  pass (x y)\n  pass (xy)\n  pass (xy)\nTest array\n  pass (abc)\n  pass (-1)\n  pass (0)\n  pass (1)\n  pass (10)\n  pass (4294967294)\n  pass (x y)\n  pass (xy)\n  pass (xy)\nTest es5 array\n  pass (abc)\n  pass (-1)\n  pass (0)\n  pass (1)\n  pass (10)\n  pass (4294967294)\n  pass (x y)\n  pass (xy)\n  pass (xy)\n");
