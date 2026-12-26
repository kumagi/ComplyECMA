/*---
description: chakracore Lib/construct.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

function write(v) { WScript.Echo(v + ""); }

var errorCount = 0;

// global

var globalList = [
    ["eval",1],
    ["parseInt",2],
    ["parseFloat",1],
    ["isNaN",1],
    ["isFinite",1],
    ["decodeURI",1],
    ["encodeURI",1],
    ["decodeURIComponent",1],
    ["encodeURIComponent",1],
    ["Object",0],
    ["Function",1],
    ["Array",1],
    ["String",1],
    ["Boolean",1],
    ["Number",1],
    ["Date",7],
    ["RegExp",2],
    ["Error",1],
    ["EvalError",1],
    ["RangeError",1],
    ["ReferenceError",1],
    ["SyntaxError",1],
    ["TypeError",1],
    ["URIError",1]
]

// Object
var objList = [
    //TODO ["constructor",0],
    ["toString",0],
    ["toLocaleString",0],
    ["valueOf",0],
    ["hasOwnProperty",1] ,
    ["isPrototypeOf",1] ,
    ["propertyIsEnumerable",1]
]

// Function
var funcList = [
    ["constructor",1],
    ["toString",0],
    ["apply",2 ],
    ["call", 1]
]

// Array
var arrList = [
    // FuncName, length
    ["constructor",1],
    ["toString",0],
    ["toLocaleString", 0],
    ["concat", 1],
    ["join",1],
    ["pop",0],
    ["push",1],
    ["reverse",0],
    ["shift",0],
    ["slice",2],
    ["sort",1],
    ["splice",2],
    ["unshift",1]
];


// String
var stringList = [
    ["constructor",1],
    ["toString",0],
    ["valueOf",0],
    ["charAt",1],
    ["charCodeAt",1],
    ["concat",1],
    ["indexOf",2],
    ["lastIndexOf",2],
    ["localeCompare",1],
    ["match",1],
    ["replace",1],
    ["search",0],
    ["slice",0],
    ["split",2],
    ["substring",2],
    ["toLowerCase",0],
    ["toLocaleLowerCase",0],
    ["toUpperCase",0],
    ["toLocaleUpperCase",0],

    // not in ECMA spec

    ["anchor",1],
    ["big",0],
    ["blink",0],
    ["bold",0],
    ["fixed",0],
    ["fontcolor",1],
    ["fontsize",1],
    ["italics",0],
    ["link",1],
    ["small",0],
    ["strike",0],
    ["sub",0],
    ["sup",0],
    ["substr",2]
]

var stringList2 = [
    ["fromCharCode", 0]
];

// Boolean
var boolList = [
    ["constructor",1],
    ["toString",0],
    ["valueOf",0]
]

//Number

var numberList = [
    ["constructor",1],
    ["toString",1],
    ["toLocaleString",0],
    ["valueOf",0],
    ["toFixed",1],
    ["toExponential",1],
    ["toPrecision",1]
]

// Math object is a single object  - 18
var mathList = [

    ["abs",1],
    ["acos",1],
    ["asin",1],
    ["atan",1],
    ["atan2",2],
    ["ceil",1],
    ["cos",1],
    ["exp",1],
    ["floor",1],
    ["log",1],
    ["max",2],
    ["min",2],
    ["pow",2],
    ["random",0],
    ["round",1],
    ["sin",1],
    ["sqrt",1],
    ["tan",1]
]

// Date Prototype object
var dateList = [
    ["constructor",7],

    ["toString",0],
    ["toDateString",0],
    ["toTimeString",0],
    ["toLocaleString",0],
    ["toLocaleDateString",0],

    ["valueOf",0],

    ["getTime",0],

    ["getFullYear",0],
    ["getUTCFullYear",0],

    ["getMonth",0],
    ["getUTCMonth",0],

    ["getDate",0],
    ["getUTCDate",0],

    ["getDay",0],
    ["getUTCDay",0],

    ["getHours",0],
    ["getUTCHours",0],

    ["getMinutes",0],
    ["getUTCMinutes",0],

    ["getSeconds",0],
    ["getUTCSeconds",0],

    ["getMilliseconds",0],
    ["getUTCMilliseconds",0],

    ["getTimezoneOffset",0],

    ["setTime",1],

    ["setMilliseconds",1],
    ["setUTCMilliseconds",1],

    ["setSeconds",2],
    ["setUTCSeconds",2],

    ["setMinutes",3],
    ["setUTCMinutes",3],

    ["setHours",4],
    ["setUTCHours",4],

    ["setDate",1],
    ["setUTCDate",1],

    ["setMonth",2],
    ["setUTCMonth",2],

    ["setFullYear",3],
    ["setUTCFullYear",3],

    ["toUTCString",0],

    ["toGMTString",0],
    ["toLocaleTimeString",0 ],
    ["toUTCString",0],

    ["setYear",1],
    ["getYear",0]
]

// static date functions
var dateList2 = [
    ["parse",1],
    ["UTC",7]
]



// RegExp object

var regxpList = [
    ["constructor",2],
    ["exec",1],
    ["test",1],
    ["toString",0] //,
    // not in ECMA spec
    // TODO ["compile",2]

]


// Error object

var errorList = [
    ["constructor",1],
    ["name",5],
    ["message",0],
    ["toString",0]
]


function doEval(scen) {
    try {
        var res = eval(scen);
        write("No Exception: " + scen);
    } catch (e) {
        write("   Exception: " + scen + ".  :: " + e.message);
    }
}

var somevar = 0;

function TestNew(list, str) {
    for (var i=0; i<list.length; i++) {
        var fname = list[i][0];
        doEval("somevar = new " + str+fname+"()");
    }
}

TestNew(globalList,"");

TestNew(objList, "Object.prototype.");

TestNew(funcList, "Function.prototype.");

TestNew(arrList, "Array.prototype.");

TestNew(stringList, "String.prototype.");
TestNew(stringList2, "String.");

TestNew(boolList, "Boolean.prototype.");

TestNew(numberList, "Number.prototype.");

TestNew(mathList, "Math.");

TestNew(dateList, "Date.prototype.");
TestNew(dateList2,"Date.");

TestNew(regxpList, "RegExp.prototype.");

TestNew(errorList, "Error.prototype.");


if ( errorCount > 0 ) {
    throw Error(errorCount + " Test(s) Failed");
}

;__ce.end("   Exception: somevar = new eval().  :: Function is not a constructor\n   Exception: somevar = new parseInt().  :: Function is not a constructor\n   Exception: somevar = new parseFloat().  :: Function is not a constructor\n   Exception: somevar = new isNaN().  :: Function is not a constructor\n   Exception: somevar = new isFinite().  :: Function is not a constructor\n   Exception: somevar = new decodeURI().  :: Function is not a constructor\n   Exception: somevar = new encodeURI().  :: Function is not a constructor\n   Exception: somevar = new decodeURIComponent().  :: Function is not a constructor\n   Exception: somevar = new encodeURIComponent().  :: Function is not a constructor\nNo Exception: somevar = new Object()\nNo Exception: somevar = new Function()\nNo Exception: somevar = new Array()\nNo Exception: somevar = new String()\nNo Exception: somevar = new Boolean()\nNo Exception: somevar = new Number()\nNo Exception: somevar = new Date()\nNo Exception: somevar = new RegExp()\nNo Exception: somevar = new Error()\nNo Exception: somevar = new EvalError()\nNo Exception: somevar = new RangeError()\nNo Exception: somevar = new ReferenceError()\nNo Exception: somevar = new SyntaxError()\nNo Exception: somevar = new TypeError()\nNo Exception: somevar = new URIError()\n   Exception: somevar = new Object.prototype.toString().  :: Function is not a constructor\n   Exception: somevar = new Object.prototype.toLocaleString().  :: Function is not a constructor\n   Exception: somevar = new Object.prototype.valueOf().  :: Function is not a constructor\n   Exception: somevar = new Object.prototype.hasOwnProperty().  :: Function is not a constructor\n   Exception: somevar = new Object.prototype.isPrototypeOf().  :: Function is not a constructor\n   Exception: somevar = new Object.prototype.propertyIsEnumerable().  :: Function is not a constructor\nNo Exception: somevar = new Function.prototype.constructor()\n   Exception: somevar = new Function.prototype.toString().  :: Function is not a constructor\n   Exception: somevar = new Function.prototype.apply().  :: Function is not a constructor\n   Exception: somevar = new Function.prototype.call().  :: Function is not a constructor\nNo Exception: somevar = new Array.prototype.constructor()\n   Exception: somevar = new Array.prototype.toString().  :: Function is not a constructor\n   Exception: somevar = new Array.prototype.toLocaleString().  :: Function is not a constructor\n   Exception: somevar = new Array.prototype.concat().  :: Function is not a constructor\n   Exception: somevar = new Array.prototype.join().  :: Function is not a constructor\n   Exception: somevar = new Array.prototype.pop().  :: Function is not a constructor\n   Exception: somevar = new Array.prototype.push().  :: Function is not a constructor\n   Exception: somevar = new Array.prototype.reverse().  :: Function is not a constructor\n   Exception: somevar = new Array.prototype.shift().  :: Function is not a constructor\n   Exception: somevar = new Array.prototype.slice().  :: Function is not a constructor\n   Exception: somevar = new Array.prototype.sort().  :: Function is not a constructor\n   Exception: somevar = new Array.prototype.splice().  :: Function is not a constructor\n   Exception: somevar = new Array.prototype.unshift().  :: Function is not a constructor\nNo Exception: somevar = new String.prototype.constructor()\n   Exception: somevar = new String.prototype.toString().  :: Function is not a constructor\n   Exception: somevar = new String.prototype.valueOf().  :: Function is not a constructor\n   Exception: somevar = new String.prototype.charAt().  :: Function is not a constructor\n   Exception: somevar = new String.prototype.charCodeAt().  :: Function is not a constructor\n   Exception: somevar = new String.prototype.concat().  :: Function is not a constructor\n   Exception: somevar = new String.prototype.indexOf().  :: Function is not a constructor\n   Exception: somevar = new String.prototype.lastIndexOf().  :: Function is not a constructor\n   Exception: somevar = new String.prototype.localeCompare().  :: Function is not a constructor\n   Exception: somevar = new String.prototype.match().  :: Function is not a constructor\n   Exception: somevar = new String.prototype.replace().  :: Function is not a constructor\n   Exception: somevar = new String.prototype.search().  :: Function is not a constructor\n   Exception: somevar = new String.prototype.slice().  :: Function is not a constructor\n   Exception: somevar = new String.prototype.split().  :: Function is not a constructor\n   Exception: somevar = new String.prototype.substring().  :: Function is not a constructor\n   Exception: somevar = new String.prototype.toLowerCase().  :: Function is not a constructor\n   Exception: somevar = new String.prototype.toLocaleLowerCase().  :: Function is not a constructor\n   Exception: somevar = new String.prototype.toUpperCase().  :: Function is not a constructor\n   Exception: somevar = new String.prototype.toLocaleUpperCase().  :: Function is not a constructor\n   Exception: somevar = new String.prototype.anchor().  :: Function is not a constructor\n   Exception: somevar = new String.prototype.big().  :: Function is not a constructor\n   Exception: somevar = new String.prototype.blink().  :: Function is not a constructor\n   Exception: somevar = new String.prototype.bold().  :: Function is not a constructor\n   Exception: somevar = new String.prototype.fixed().  :: Function is not a constructor\n   Exception: somevar = new String.prototype.fontcolor().  :: Function is not a constructor\n   Exception: somevar = new String.prototype.fontsize().  :: Function is not a constructor\n   Exception: somevar = new String.prototype.italics().  :: Function is not a constructor\n   Exception: somevar = new String.prototype.link().  :: Function is not a constructor\n   Exception: somevar = new String.prototype.small().  :: Function is not a constructor\n   Exception: somevar = new String.prototype.strike().  :: Function is not a constructor\n   Exception: somevar = new String.prototype.sub().  :: Function is not a constructor\n   Exception: somevar = new String.prototype.sup().  :: Function is not a constructor\n   Exception: somevar = new String.prototype.substr().  :: Function is not a constructor\n   Exception: somevar = new String.fromCharCode().  :: Function is not a constructor\nNo Exception: somevar = new Boolean.prototype.constructor()\n   Exception: somevar = new Boolean.prototype.toString().  :: Function is not a constructor\n   Exception: somevar = new Boolean.prototype.valueOf().  :: Function is not a constructor\nNo Exception: somevar = new Number.prototype.constructor()\n   Exception: somevar = new Number.prototype.toString().  :: Function is not a constructor\n   Exception: somevar = new Number.prototype.toLocaleString().  :: Function is not a constructor\n   Exception: somevar = new Number.prototype.valueOf().  :: Function is not a constructor\n   Exception: somevar = new Number.prototype.toFixed().  :: Function is not a constructor\n   Exception: somevar = new Number.prototype.toExponential().  :: Function is not a constructor\n   Exception: somevar = new Number.prototype.toPrecision().  :: Function is not a constructor\n   Exception: somevar = new Math.abs().  :: Function is not a constructor\n   Exception: somevar = new Math.acos().  :: Function is not a constructor\n   Exception: somevar = new Math.asin().  :: Function is not a constructor\n   Exception: somevar = new Math.atan().  :: Function is not a constructor\n   Exception: somevar = new Math.atan2().  :: Function is not a constructor\n   Exception: somevar = new Math.ceil().  :: Function is not a constructor\n   Exception: somevar = new Math.cos().  :: Function is not a constructor\n   Exception: somevar = new Math.exp().  :: Function is not a constructor\n   Exception: somevar = new Math.floor().  :: Function is not a constructor\n   Exception: somevar = new Math.log().  :: Function is not a constructor\n   Exception: somevar = new Math.max().  :: Function is not a constructor\n   Exception: somevar = new Math.min().  :: Function is not a constructor\n   Exception: somevar = new Math.pow().  :: Function is not a constructor\n   Exception: somevar = new Math.random().  :: Function is not a constructor\n   Exception: somevar = new Math.round().  :: Function is not a constructor\n   Exception: somevar = new Math.sin().  :: Function is not a constructor\n   Exception: somevar = new Math.sqrt().  :: Function is not a constructor\n   Exception: somevar = new Math.tan().  :: Function is not a constructor\nNo Exception: somevar = new Date.prototype.constructor()\n   Exception: somevar = new Date.prototype.toString().  :: Function is not a constructor\n   Exception: somevar = new Date.prototype.toDateString().  :: Function is not a constructor\n   Exception: somevar = new Date.prototype.toTimeString().  :: Function is not a constructor\n   Exception: somevar = new Date.prototype.toLocaleString().  :: Function is not a constructor\n   Exception: somevar = new Date.prototype.toLocaleDateString().  :: Function is not a constructor\n   Exception: somevar = new Date.prototype.valueOf().  :: Function is not a constructor\n   Exception: somevar = new Date.prototype.getTime().  :: Function is not a constructor\n   Exception: somevar = new Date.prototype.getFullYear().  :: Function is not a constructor\n   Exception: somevar = new Date.prototype.getUTCFullYear().  :: Function is not a constructor\n   Exception: somevar = new Date.prototype.getMonth().  :: Function is not a constructor\n   Exception: somevar = new Date.prototype.getUTCMonth().  :: Function is not a constructor\n   Exception: somevar = new Date.prototype.getDate().  :: Function is not a constructor\n   Exception: somevar = new Date.prototype.getUTCDate().  :: Function is not a constructor\n   Exception: somevar = new Date.prototype.getDay().  :: Function is not a constructor\n   Exception: somevar = new Date.prototype.getUTCDay().  :: Function is not a constructor\n   Exception: somevar = new Date.prototype.getHours().  :: Function is not a constructor\n   Exception: somevar = new Date.prototype.getUTCHours().  :: Function is not a constructor\n   Exception: somevar = new Date.prototype.getMinutes().  :: Function is not a constructor\n   Exception: somevar = new Date.prototype.getUTCMinutes().  :: Function is not a constructor\n   Exception: somevar = new Date.prototype.getSeconds().  :: Function is not a constructor\n   Exception: somevar = new Date.prototype.getUTCSeconds().  :: Function is not a constructor\n   Exception: somevar = new Date.prototype.getMilliseconds().  :: Function is not a constructor\n   Exception: somevar = new Date.prototype.getUTCMilliseconds().  :: Function is not a constructor\n   Exception: somevar = new Date.prototype.getTimezoneOffset().  :: Function is not a constructor\n   Exception: somevar = new Date.prototype.setTime().  :: Function is not a constructor\n   Exception: somevar = new Date.prototype.setMilliseconds().  :: Function is not a constructor\n   Exception: somevar = new Date.prototype.setUTCMilliseconds().  :: Function is not a constructor\n   Exception: somevar = new Date.prototype.setSeconds().  :: Function is not a constructor\n   Exception: somevar = new Date.prototype.setUTCSeconds().  :: Function is not a constructor\n   Exception: somevar = new Date.prototype.setMinutes().  :: Function is not a constructor\n   Exception: somevar = new Date.prototype.setUTCMinutes().  :: Function is not a constructor\n   Exception: somevar = new Date.prototype.setHours().  :: Function is not a constructor\n   Exception: somevar = new Date.prototype.setUTCHours().  :: Function is not a constructor\n   Exception: somevar = new Date.prototype.setDate().  :: Function is not a constructor\n   Exception: somevar = new Date.prototype.setUTCDate().  :: Function is not a constructor\n   Exception: somevar = new Date.prototype.setMonth().  :: Function is not a constructor\n   Exception: somevar = new Date.prototype.setUTCMonth().  :: Function is not a constructor\n   Exception: somevar = new Date.prototype.setFullYear().  :: Function is not a constructor\n   Exception: somevar = new Date.prototype.setUTCFullYear().  :: Function is not a constructor\n   Exception: somevar = new Date.prototype.toUTCString().  :: Function is not a constructor\n   Exception: somevar = new Date.prototype.toGMTString().  :: Function is not a constructor\n   Exception: somevar = new Date.prototype.toLocaleTimeString().  :: Function is not a constructor\n   Exception: somevar = new Date.prototype.toUTCString().  :: Function is not a constructor\n   Exception: somevar = new Date.prototype.setYear().  :: Function is not a constructor\n   Exception: somevar = new Date.prototype.getYear().  :: Function is not a constructor\n   Exception: somevar = new Date.parse().  :: Function is not a constructor\n   Exception: somevar = new Date.UTC().  :: Function is not a constructor\nNo Exception: somevar = new RegExp.prototype.constructor()\n   Exception: somevar = new RegExp.prototype.exec().  :: Function is not a constructor\n   Exception: somevar = new RegExp.prototype.test().  :: Function is not a constructor\n   Exception: somevar = new RegExp.prototype.toString().  :: Function is not a constructor\nNo Exception: somevar = new Error.prototype.constructor()\n   Exception: somevar = new Error.prototype.name().  :: Object doesn't support this action\n   Exception: somevar = new Error.prototype.message().  :: Object doesn't support this action\n   Exception: somevar = new Error.prototype.toString().  :: Function is not a constructor\n");
