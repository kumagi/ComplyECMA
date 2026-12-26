/*---
description: chakracore es6/arraywithproxy.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

var p1 = new Proxy([], {
    get: function (target, property) {
        print('get trap: ' + property.toString());
        return Reflect['get'].apply(this, arguments);
    }
});

var p2 = new Proxy([0,1,2,3], {
    get: function (target, property) {
        print('get trap: ' + property.toString());
        return Reflect['get'].apply(this, arguments);
    },
    has: function(target, property){
        print('has trap: ' + property);
        return Reflect.has(target, property);
    },
    deleteProperty: function(target, property){
        print('delete trap: ' + property);
        return true;
    }
});

print('concat test#1');
p1.concat();
print('concat test#2');
p2.concat('a','b','c');
print('unshift  test');
p1.unshift();
print('splice test');
p2.splice(0,4,9,4);


;__ce.end("concat test#1\nget trap: concat\nget trap: constructor\nget trap: Symbol(Symbol.isConcatSpreadable)\nget trap: length\nconcat test#2\nget trap: concat\nget trap: constructor\nget trap: Symbol(Symbol.isConcatSpreadable)\nget trap: length\nhas trap: 0\nget trap: 0\nhas trap: 1\nget trap: 1\nhas trap: 2\nget trap: 2\nhas trap: 3\nget trap: 3\nunshift  test\nget trap: unshift\nget trap: length\nsplice test\nget trap: splice\nget trap: length\nget trap: constructor\nhas trap: 0\nget trap: 0\nhas trap: 1\nget trap: 1\nhas trap: 2\nget trap: 2\nhas trap: 3\nget trap: 3\ndelete trap: 3\ndelete trap: 2\n");
