/*---
description: chakracore Function/sameNamePara.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

function write(v) { WScript.Echo(v + ""); }

var x = "g.x";
var y = "g.y";
var z = "g.z";

function f1(x,x) {
    write('f1      : ' + Array.prototype.join.call(arguments) + '. x:' + x + ' y:' + y + ' z:' + z);
    eval("write('f1(eval): ' + Array.prototype.join.call(arguments) + '. x:' + x + ' y:' + y + ' z:' + z)");
}

function f2(x,x,x,x,x) {
    write('f2      : ' + Array.prototype.join.call(arguments) + '. x:' + x + ' y:' + y + ' z:' + z);
    eval("write('f2(eval): ' + Array.prototype.join.call(arguments) + '. x:' + x + ' y:' + y + ' z:' + z)");
}

function f3(x,y,x) {
    write('f3      : ' + Array.prototype.join.call(arguments) + '. x:' + x + ' y:' + y + ' z:' + z);
    eval("write('f3(eval): ' + Array.prototype.join.call(arguments) + '. x:' + x + ' y:' + y + ' z:' + z)");
}

function f4(x,y,y,x,z,z) {
    write('f4      : ' + Array.prototype.join.call(arguments) + '. x:' + x + ' y:' + y + ' z:' + z);
    eval("write('f4(eval): ' + Array.prototype.join.call(arguments) + '. x:' + x + ' y:' + y + ' z:' + z)");
}


for (var i = 1; i < 5; i++) {
    var fnc = "f" + i + "(";
    var para = "";
    
    for (var j = 1; j < 8; j++) {
        eval(fnc + para + ");");
        if (j != 1) {
            para += ", ";
        }
        para += j;
    }
}


function w1(x, x) {
    with ({})
        write("w1 : " + arguments[0] + " " + arguments[1]);
}

w1(50, 60);
;__ce.end("f1      : . x:undefined y:g.y z:g.z\nf1(eval): . x:undefined y:g.y z:g.z\nf1      : 1. x:undefined y:g.y z:g.z\nf1(eval): 1. x:undefined y:g.y z:g.z\nf1      : 1,2. x:2 y:g.y z:g.z\nf1(eval): 1,2. x:2 y:g.y z:g.z\nf1      : 1,2,3. x:2 y:g.y z:g.z\nf1(eval): 1,2,3. x:2 y:g.y z:g.z\nf1      : 1,2,3,4. x:2 y:g.y z:g.z\nf1(eval): 1,2,3,4. x:2 y:g.y z:g.z\nf1      : 1,2,3,4,5. x:2 y:g.y z:g.z\nf1(eval): 1,2,3,4,5. x:2 y:g.y z:g.z\nf1      : 1,2,3,4,5,6. x:2 y:g.y z:g.z\nf1(eval): 1,2,3,4,5,6. x:2 y:g.y z:g.z\nf2      : . x:undefined y:g.y z:g.z\nf2(eval): . x:undefined y:g.y z:g.z\nf2      : 1. x:undefined y:g.y z:g.z\nf2(eval): 1. x:undefined y:g.y z:g.z\nf2      : 1,2. x:undefined y:g.y z:g.z\nf2(eval): 1,2. x:undefined y:g.y z:g.z\nf2      : 1,2,3. x:undefined y:g.y z:g.z\nf2(eval): 1,2,3. x:undefined y:g.y z:g.z\nf2      : 1,2,3,4. x:undefined y:g.y z:g.z\nf2(eval): 1,2,3,4. x:undefined y:g.y z:g.z\nf2      : 1,2,3,4,5. x:5 y:g.y z:g.z\nf2(eval): 1,2,3,4,5. x:5 y:g.y z:g.z\nf2      : 1,2,3,4,5,6. x:5 y:g.y z:g.z\nf2(eval): 1,2,3,4,5,6. x:5 y:g.y z:g.z\nf3      : . x:undefined y:undefined z:g.z\nf3(eval): . x:undefined y:undefined z:g.z\nf3      : 1. x:undefined y:undefined z:g.z\nf3(eval): 1. x:undefined y:undefined z:g.z\nf3      : 1,2. x:undefined y:2 z:g.z\nf3(eval): 1,2. x:undefined y:2 z:g.z\nf3      : 1,2,3. x:3 y:2 z:g.z\nf3(eval): 1,2,3. x:3 y:2 z:g.z\nf3      : 1,2,3,4. x:3 y:2 z:g.z\nf3(eval): 1,2,3,4. x:3 y:2 z:g.z\nf3      : 1,2,3,4,5. x:3 y:2 z:g.z\nf3(eval): 1,2,3,4,5. x:3 y:2 z:g.z\nf3      : 1,2,3,4,5,6. x:3 y:2 z:g.z\nf3(eval): 1,2,3,4,5,6. x:3 y:2 z:g.z\nf4      : . x:undefined y:undefined z:undefined\nf4(eval): . x:undefined y:undefined z:undefined\nf4      : 1. x:undefined y:undefined z:undefined\nf4(eval): 1. x:undefined y:undefined z:undefined\nf4      : 1,2. x:undefined y:undefined z:undefined\nf4(eval): 1,2. x:undefined y:undefined z:undefined\nf4      : 1,2,3. x:undefined y:3 z:undefined\nf4(eval): 1,2,3. x:undefined y:3 z:undefined\nf4      : 1,2,3,4. x:4 y:3 z:undefined\nf4(eval): 1,2,3,4. x:4 y:3 z:undefined\nf4      : 1,2,3,4,5. x:4 y:3 z:undefined\nf4(eval): 1,2,3,4,5. x:4 y:3 z:undefined\nf4      : 1,2,3,4,5,6. x:4 y:3 z:6\nf4(eval): 1,2,3,4,5,6. x:4 y:3 z:6\nw1 : 50 60\n");
