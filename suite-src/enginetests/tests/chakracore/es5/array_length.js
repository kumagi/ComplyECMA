/*---
description: chakracore es5/array_length.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

var echo = WScript.Echo;

function guarded_call(func) {
    try {
        func();
    } catch (e) {
        echo(e.name + " : " + e.message);
    }
}

var testCount = 0;
function scenario(title, func) {
    if (testCount > 0) {
        echo("\n");
    }
    echo((testCount++) + ".", title);
    guarded_call(func);
}

function dumpProp(obj, name) {
    var desc = Object.getOwnPropertyDescriptor(obj, name);
    var s = "  " + name + ": " + obj[name];
    if (desc) {
        if (desc.enumerable) { s += " enumerable"; }
        if (desc.configurable) { s += " configurable"; }
        if (desc.writable) { s += " writable"; }
        if (desc.getter) { s += " getter"; }
        if (desc.setter) { s += " setter"; }
    }
    echo(s);
}

scenario("[[Value]] absent, set enumerable: true", function () {
    var o = [];
    guarded_call(function () {
        Object.defineProperty(o, "length", { enumerable: true });
    });
    dumpProp(o, "length");
});

scenario("[[Value]] absent, set configurable: true", function () {
    var o = [];
    guarded_call(function () {
        Object.defineProperty(o, "length", { configurable: true });
    });
    dumpProp(o, "length");
});

scenario("[[Value]] absent, empty descriptor", function () {
    var o = [];
    Object.defineProperty(o, "length", {});
    dumpProp(o, "length");
});

scenario("[[Value]] absent, no change", function () {
    var o = [];
    Object.defineProperty(o, "length", { enumerable: false, configurable: false });
    dumpProp(o, "length");
});

scenario("[[Value]] absent, set writable: true", function () {
    var o = [];
    Object.defineProperty(o, "length", { writable: true });
    dumpProp(o, "length");
    o.length = 10;
    echo("  length:", o.length);
});

scenario("[[Value]] absent, set writable: false", function () {
    var o = [];
    Object.defineProperty(o, "length", { writable: false });
    dumpProp(o, "length");
    o.length = 10;
    echo("  length:", o.length);
});

scenario("[[Value]] absent, set multiple -- configurable: false, writable: false", function () {
    var o = [];
    guarded_call(function () {
        Object.defineProperty(o, "length", { configurable: false, writable: false });
    });
    dumpProp(o, "length");
});

scenario("[[Value]] absent, set multiple -- enumerable: false, writable: false", function () {
    var o = [];
    guarded_call(function () {
        Object.defineProperty(o, "length", { enumerable: false, writable: false });
    });
    dumpProp(o, "length");
});

scenario("[[Value]] invalid 1", function () {
    var o = [0, 1, 2];
    guarded_call(function () {
        Object.defineProperty(o, "length", { value: Infinity });
    });
    dumpProp(o, "length");
    echo(" ", o);
});

scenario("[[Value]] invalid 2", function () {
    var o = [0, 1, 2];
    guarded_call(function () {
        Object.defineProperty(o, "length", { value: -3 });
    });
    dumpProp(o, "length");
    echo(" ", o);
});

scenario("newLen >= oldLen, set enumerable: true", function () {
    var o = [0, 1, 2];
    guarded_call(function () {
        Object.defineProperty(o, "length", { value: 5, enumerable: true });
    });
    dumpProp(o, "length");
    echo(" ", o);
});

scenario("newLen >= oldLen, set enumerable: false", function () {
    var o = [0, 1, 2];
    Object.defineProperty(o, "length", { value: 5, enumerable: false });
    dumpProp(o, "length");
    echo(" ", o);
});

scenario("newLen >= oldLen, set configurable: true", function () {
    var o = [0, 1, 2];
    guarded_call(function () {
        Object.defineProperty(o, "length", { value: 5, configurable: true });
    });
    dumpProp(o, "length");
    echo(" ", o);
});

scenario("newLen >= oldLen, set configurable: false", function () {
    var o = [0, 1, 2];
    Object.defineProperty(o, "length", { value: 5, configurable: false });
    dumpProp(o, "length");
    echo(" ", o);
});

scenario("newLen >= oldLen, set configurable: false, enumerable: false", function () {
    var o = [0, 1, 2];
    Object.defineProperty(o, "length", { value: 5, configurable: false, enumerable: false });
    dumpProp(o, "length");
    echo(" ", o);
});

scenario("newLen >= oldLen, set configurable: false, enumerable: true", function () {
    var o = [0, 1, 2];
    Object.defineProperty(o, "length", { value: 5, configurable: false, enumerable: true });
    dumpProp(o, "length");
    echo(" ", o);
});

scenario("newLen >= oldLen, set writable: true", function () {
    var o = [0, 1, 2];
    Object.defineProperty(o, "length", { value: 5, writable: true });
    dumpProp(o, "length");
    echo(" ", o);
    o.length = 10;
    echo(" ", o);
});

scenario("newLen >= oldLen, set writable: false", function () {
    var o = [0, 1, 2];
    Object.defineProperty(o, "length", { value: 5, writable: false });
    dumpProp(o, "length");
    echo(" ", o);
    o.length = 10;
    echo(" ", o);
});

scenario("newLen < oldLen, oldLen writable: false", function () {
    var o = [0, 1, 2];
    Object.defineProperty(o, "length", { writable: false });

    guarded_call(function () {
        Object.defineProperty(o, "length", { value: 2, writable: true });
    });
    dumpProp(o, "length");
    echo(" ", o);
    o.length = 10;
    echo(" ", o);
});

scenario("newLen < oldLen, set enumerable: true", function () {
    var o = [0, 1, 2];
    guarded_call(function () {
        Object.defineProperty(o, "length", { value: 2, enumerable: true });
    });
    dumpProp(o, "length");
    echo(" ", o);
});

scenario("newLen < oldLen, set configurable: true", function () {
    var o = [0, 1, 2];
    guarded_call(function () {
        Object.defineProperty(o, "length", { value: 2, configurable: true });
    });
    dumpProp(o, "length");
    echo(" ", o);
});

scenario("newLen < oldLen, set writable: true", function () {
    var o = [0, 1, 2];
    Object.defineProperty(o, "length", { value: 2, writable: true });
    dumpProp(o, "length");
    echo(" ", o);
    o.length = 10;
    echo(" ", o);
});

scenario("newLen < oldLen, set writable: false", function () {
    var o = [0, 1, 2];
    Object.defineProperty(o, "length", { value: 2, writable: false });
    dumpProp(o, "length");
    echo(" ", o);
    o.length = 10;
    echo(" ", o);
});

scenario("newLen < oldLen, set writable: true, an element can't delete", function () {
    var o = [0, 1, 2, 3, 4, 5];
    Object.defineProperty(o, 3, { configurable: false });
    dumpProp(o, 3);

    guarded_call(function () {
        Object.defineProperty(o, "length", { value: 2, writable: true });
    });
    dumpProp(o, "length");
    echo(" ", o);
});

scenario("newLen < oldLen, set writable: false, an element can't delete", function () {
    var o = [0, 1, 2, 3, 4, 5];
    Object.defineProperty(o, 3, { configurable: false });
    dumpProp(o, 3);

    guarded_call(function () {
        Object.defineProperty(o, "length", { value: 2, writable: false });
    });
    dumpProp(o, "length");
    echo(" ", o);
});

scenario("newLen < oldLen, an accessor can't delete", function () {
    var o = [0, 1, 2, 3, 4, 5];
    Object.defineProperty(o, 3, { get: function(){ return "get 3"}, configurable: false });
    dumpProp(o, 3);

    guarded_call(function () {
        Object.defineProperty(o, "length", { value: 2, writable: false });
    });
    dumpProp(o, "length");
    echo(" ", o);
});

scenario("newLen < oldLen, an element can't delete, newLen == it", function () {
    var o = [0, 1, 2, 3, 4, 5];
    Object.defineProperty(o, 3, { configurable: false });
    dumpProp(o, 3);

    guarded_call(function () {
        Object.defineProperty(o, "length", { value: 3, writable: false });
    });
    dumpProp(o, "length");
    echo(" ", o);
});

scenario("newLen < oldLen, an element can't delete, but newLen beyond it", function () {
    var o = [0, 1, 2, 3, 4, 5];
    Object.defineProperty(o, 3, { configurable: false });
    dumpProp(o, 3);

    Object.defineProperty(o, "length", { value: 4, writable: false });
    dumpProp(o, "length");
    echo(" ", o);
});

scenario("newLen < oldLen, many attributes", function () {
    var o = [];
    for (var i = 0; i < 10; i++) {
        if (i % 2) {
            Object.defineProperty(o, i, { value: i, configurable: true });
        } else {
            var getValue = "get" + i;
            Object.defineProperty(o, i, { get: function () { return getValue; }, configurable: true });
        }
        dumpProp(o, i);
    }
    echo(" ", o);

    Object.defineProperty(o, "length", { value: 4, writable: false });
    dumpProp(o, "length");
    echo(" ", o);
    for (var i = 0; i < 10; i++) {
        dumpProp(o, i);
    }
});

scenario("newLen < oldLen, many attributes, one cannot delete", function () {
    var o = [];
    for (var i = 0; i < 10; i++) {
        if (i % 2) {
            var b = (i !== 5);
            Object.defineProperty(o, i, { value: i, configurable: b });
        } else {
            var getValue = "get" + i;
            Object.defineProperty(o, i, { get: function () { return getValue; }, configurable: true });
        }
        dumpProp(o, i);
    }
    echo(" ", o);

    guarded_call(function () {
        Object.defineProperty(o, "length", { value: 4, writable: false });
    });
    dumpProp(o, "length");
    echo(" ", o);
    for (var i = 0; i < 10; i++) {
        dumpProp(o, i);
    }
});

scenario("newLen < oldLen, many attributes, data item cannot delete", function () {
    var o = [];
    for (var i = 0; i < 10; i++) {
        if (i % 2) {
            Object.defineProperty(o, i, { value: i, configurable: true });
        } else {
            var getValue = "get" + i;
            Object.defineProperty(o, i, { get: function () { return getValue; }, configurable: true });
        }
    }
    // append some data item not in attribute map
    for (var i = 10; i < 15; i++) {
        o[i] = i;
    }
    Object.seal(o);
    echo(" ", o);

    guarded_call(function () {
        Object.defineProperty(o, "length", { value: 4, writable: false });
    });
    dumpProp(o, "length");
    echo(" ", o);
});

scenario("newLen < oldLen, a few attributes, one cannot delete", function () {
    var o = [];
    for (var i = 0; i < 10; i++) {
        if (i % 5) {
            o[i] = i;
        } else {
            Object.defineProperty(o, i, { value: i, configurable: false });
        }
    }
    echo(" ", o);

    guarded_call(function () {
        Object.defineProperty(o, "length", { value: 3, writable: false });
    });
    dumpProp(o, "length");
    echo(" ", o);
});

scenario("newLen < oldLen, no attributes, data item cannot delete", function () {
    var o = [];
    for (var i = 0; i < 10; i++) {
        o[i] = i;
    }
    Object.seal(o);
    echo(" ", o);

    guarded_call(function () {
        Object.defineProperty(o, "length", { value: 3, writable: false });
    });
    dumpProp(o, "length");
    echo(" ", o);
});

scenario("[[Put]] length: newLen < oldLen, many attributes", function () {
    var o = [];
    for (var i = 0; i < 10; i++) {
        if (i % 2) {
            Object.defineProperty(o, i, { value: i, configurable: true });
        } else {
            var getValue = "get" + i;
            Object.defineProperty(o, i, { get: function () { return getValue; }, configurable: true });
        }
        dumpProp(o, i);
    }
    echo(" ", o);

    o.length = 4;
    dumpProp(o, "length");
    echo(" ", o);
    for (var i = 0; i < 10; i++) {
        dumpProp(o, i);
    }
});

scenario("[[Put]] length: newLen < oldLen, many attributes, one cannot delete", function () {
    var o = [];
    for (var i = 0; i < 10; i++) {
        if (i % 2) {
            var b = (i !== 5);
            Object.defineProperty(o, i, { value: i, configurable: b });
        } else {
            var getValue = "get" + i;
            Object.defineProperty(o, i, { get: function () { return getValue; }, configurable: true });
        }
        dumpProp(o, i);
    }
    echo(" ", o);

    o.length = 4; // This would throw in strict mode
    dumpProp(o, "length");
    echo(" ", o);
    for (var i = 0; i < 10; i++) {
        dumpProp(o, i);
    }
});

scenario("Add item beyond non-writable length", function () {
    var o = [0, 1, 2, 3, 4, 5];
    Object.defineProperty(o, "length", { writable: false });

    guarded_call(function () {
        Object.defineProperty(o, 9, { value: 9, enumerable: true, configurable: true, writable: false });
    });
    echo(" ", o);
});

scenario("Add accessor beyond non-writable length", function () {
    var o = [0, 1, 2, 3, 4, 5];
    Object.defineProperty(o, "length", { writable: false });

    guarded_call(function () {
        Object.defineProperty(o, 9, { get: function () { return "get9"; }, configurable: true });
    });
    echo(" ", o);
});

scenario("SetItem beyond non-writable length", function () {
    var o = [0, 1, 2, 3, 4, 5];
    Object.defineProperty(o, "length", { writable: false });

    o[9] = 9; // This would throw in strict mode
    echo(" ", o);
});

scenario("SetItem with name beyond non-writable length", function () {
    var o = [0, 1, 2, 3, 4, 5];
    Object.defineProperty(o, "length", { writable: false });

    var name = "9";
    o[name] = 9; // This would throw in strict mode
    echo(" ", o);
});

scenario("freeze should set length writable: false", function () {
    var o = [0, 1, 2, 3, 4, 5];
    Object.freeze(o);
    dumpProp(o, "length");
});

scenario("isFrozen should check length writable", function () {
    var o = [0, 1, 2, 3, 4, 5];
    for (var i = 0; i < o.length; i++) {
        Object.defineProperty(o, i, { writable: false, configurable: false });
    }
    Object.preventExtensions(o);
    echo("isFrozen:", Object.isFrozen(o)); // false, because length writable

    Object.defineProperty(o, "length", { writable: false });
    echo("isFrozen:", Object.isFrozen(o));
});


;__ce.end("0. [[Value]] absent, set enumerable: true\nTypeError : Cannot redefine non-configurable property 'length'\n  length: 0 writable\n\n\n1. [[Value]] absent, set configurable: true\nTypeError : Cannot redefine non-configurable property 'length'\n  length: 0 writable\n\n\n2. [[Value]] absent, empty descriptor\n  length: 0 writable\n\n\n3. [[Value]] absent, no change\n  length: 0 writable\n\n\n4. [[Value]] absent, set writable: true\n  length: 0 writable\n  length: 10\n\n\n5. [[Value]] absent, set writable: false\n  length: 0\n  length: 0\n\n\n6. [[Value]] absent, set multiple -- configurable: false, writable: false\n  length: 0\n\n\n7. [[Value]] absent, set multiple -- enumerable: false, writable: false\n  length: 0\n\n\n8. [[Value]] invalid 1\nRangeError : Array length must be assigned a finite positive integer\n  length: 3 writable\n  0,1,2\n\n\n9. [[Value]] invalid 2\nRangeError : Array length must be assigned a finite positive integer\n  length: 3 writable\n  0,1,2\n\n\n10. newLen >= oldLen, set enumerable: true\nTypeError : Cannot redefine non-configurable property 'length'\n  length: 3 writable\n  0,1,2\n\n\n11. newLen >= oldLen, set enumerable: false\n  length: 5 writable\n  0,1,2,,\n\n\n12. newLen >= oldLen, set configurable: true\nTypeError : Cannot redefine non-configurable property 'length'\n  length: 3 writable\n  0,1,2\n\n\n13. newLen >= oldLen, set configurable: false\n  length: 5 writable\n  0,1,2,,\n\n\n14. newLen >= oldLen, set configurable: false, enumerable: false\n  length: 5 writable\n  0,1,2,,\n\n\n15. newLen >= oldLen, set configurable: false, enumerable: true\nTypeError : Cannot redefine non-configurable property 'length'\n\n\n16. newLen >= oldLen, set writable: true\n  length: 5 writable\n  0,1,2,,\n  0,1,2,,,,,,,\n\n\n17. newLen >= oldLen, set writable: false\n  length: 5\n  0,1,2,,\n  0,1,2,,\n\n\n18. newLen < oldLen, oldLen writable: false\nTypeError : Cannot modify non-writable property 'length'\n  length: 3\n  0,1,2\n  0,1,2\n\n\n19. newLen < oldLen, set enumerable: true\nTypeError : Cannot redefine non-configurable property 'length'\n  length: 3 writable\n  0,1,2\n\n\n20. newLen < oldLen, set configurable: true\nTypeError : Cannot redefine non-configurable property 'length'\n  length: 3 writable\n  0,1,2\n\n\n21. newLen < oldLen, set writable: true\n  length: 2 writable\n  0,1\n  0,1,,,,,,,,\n\n\n22. newLen < oldLen, set writable: false\n  length: 2\n  0,1\n  0,1\n\n\n23. newLen < oldLen, set writable: true, an element can't delete\n  3: 3 enumerable writable\nTypeError : Cannot define property 'length'\n  length: 4 writable\n  0,1,2,3\n\n\n24. newLen < oldLen, set writable: false, an element can't delete\n  3: 3 enumerable writable\nTypeError : Cannot define property 'length'\n  length: 4\n  0,1,2,3\n\n\n25. newLen < oldLen, an accessor can't delete\n  3: get 3 enumerable\nTypeError : Cannot define property 'length'\n  length: 4\n  0,1,2,get 3\n\n\n26. newLen < oldLen, an element can't delete, newLen == it\n  3: 3 enumerable writable\nTypeError : Cannot define property 'length'\n  length: 4\n  0,1,2,3\n\n\n27. newLen < oldLen, an element can't delete, but newLen beyond it\n  3: 3 enumerable writable\n  length: 4\n  0,1,2,3\n\n\n28. newLen < oldLen, many attributes\n  0: get0 configurable\n  1: 1 configurable\n  2: get2 configurable\n  3: 3 configurable\n  4: get4 configurable\n  5: 5 configurable\n  6: get6 configurable\n  7: 7 configurable\n  8: get8 configurable\n  9: 9 configurable\n  get8,1,get8,3,get8,5,get8,7,get8,9\n  length: 4\n  get8,1,get8,3\n  0: get8 configurable\n  1: 1 configurable\n  2: get8 configurable\n  3: 3 configurable\n  4: undefined\n  5: undefined\n  6: undefined\n  7: undefined\n  8: undefined\n  9: undefined\n\n\n29. newLen < oldLen, many attributes, one cannot delete\n  0: get0 configurable\n  1: 1 configurable\n  2: get2 configurable\n  3: 3 configurable\n  4: get4 configurable\n  5: 5\n  6: get6 configurable\n  7: 7 configurable\n  8: get8 configurable\n  9: 9 configurable\n  get8,1,get8,3,get8,5,get8,7,get8,9\nTypeError : Cannot define property 'length'\n  length: 6\n  get8,1,get8,3,get8,5\n  0: get8 configurable\n  1: 1 configurable\n  2: get8 configurable\n  3: 3 configurable\n  4: get8 configurable\n  5: 5\n  6: undefined\n  7: undefined\n  8: undefined\n  9: undefined\n\n\n30. newLen < oldLen, many attributes, data item cannot delete\n  get8,1,get8,3,get8,5,get8,7,get8,9,10,11,12,13,14\nTypeError : Cannot define property 'length'\n  length: 15\n  get8,1,get8,3,get8,5,get8,7,get8,9,10,11,12,13,14\n\n\n31. newLen < oldLen, a few attributes, one cannot delete\n  0,1,2,3,4,5,6,7,8,9\nTypeError : Cannot define property 'length'\n  length: 6\n  0,1,2,3,4,5\n\n\n32. newLen < oldLen, no attributes, data item cannot delete\n  0,1,2,3,4,5,6,7,8,9\nTypeError : Cannot define property 'length'\n  length: 10\n  0,1,2,3,4,5,6,7,8,9\n\n\n33. [[Put]] length: newLen < oldLen, many attributes\n  0: get0 configurable\n  1: 1 configurable\n  2: get2 configurable\n  3: 3 configurable\n  4: get4 configurable\n  5: 5 configurable\n  6: get6 configurable\n  7: 7 configurable\n  8: get8 configurable\n  9: 9 configurable\n  get8,1,get8,3,get8,5,get8,7,get8,9\n  length: 4 writable\n  get8,1,get8,3\n  0: get8 configurable\n  1: 1 configurable\n  2: get8 configurable\n  3: 3 configurable\n  4: undefined\n  5: undefined\n  6: undefined\n  7: undefined\n  8: undefined\n  9: undefined\n\n\n34. [[Put]] length: newLen < oldLen, many attributes, one cannot delete\n  0: get0 configurable\n  1: 1 configurable\n  2: get2 configurable\n  3: 3 configurable\n  4: get4 configurable\n  5: 5\n  6: get6 configurable\n  7: 7 configurable\n  8: get8 configurable\n  9: 9 configurable\n  get8,1,get8,3,get8,5,get8,7,get8,9\n  length: 6 writable\n  get8,1,get8,3,get8,5\n  0: get8 configurable\n  1: 1 configurable\n  2: get8 configurable\n  3: 3 configurable\n  4: get8 configurable\n  5: 5\n  6: undefined\n  7: undefined\n  8: undefined\n  9: undefined\n\n\n35. Add item beyond non-writable length\nTypeError : Cannot modify property '9': 'length' is not writable\n  0,1,2,3,4,5\n\n\n36. Add accessor beyond non-writable length\nTypeError : Cannot modify property '9': 'length' is not writable\n  0,1,2,3,4,5\n\n\n37. SetItem beyond non-writable length\n  0,1,2,3,4,5\n\n\n38. SetItem with name beyond non-writable length\n  0,1,2,3,4,5\n\n\n39. freeze should set length writable: false\n  length: 6\n\n\n40. isFrozen should check length writable\nisFrozen: false\nisFrozen: true\n");
