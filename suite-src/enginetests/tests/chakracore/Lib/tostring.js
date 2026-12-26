/*---
description: chakracore Lib/tostring.js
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
        write(res);
    } catch (e) {
        write("   Exception: " + scen + ".  :: " + e.message);
    }
}

var somevar = 0;

function TestToString(list, str) {
    for (var i=0; i<list.length; i++) {
        var fname = list[i][0];
        var fullStr = str+fname+".toString()";
        doEval(fullStr);
    }
}

TestToString(globalList,"");

TestToString(objList, "Object.prototype.");

TestToString(funcList, "Function.prototype.");

TestToString(arrList, "Array.prototype.");

TestToString(stringList, "String.prototype.");
TestToString(stringList2, "String.");

TestToString(boolList, "Boolean.prototype.");

TestToString(numberList, "Number.prototype.");

TestToString(mathList, "Math.");

TestToString(dateList, "Date.prototype.");
TestToString(dateList2,"Date.");

TestToString(regxpList, "RegExp.prototype.");

TestToString(errorList, "Error.prototype.");


if ( errorCount > 0 ) {
    throw Error(errorCount + " Test(s) Failed");
}

;__ce.end("function eval() { [native code] }\nfunction parseInt() { [native code] }\nfunction parseFloat() { [native code] }\nfunction isNaN() { [native code] }\nfunction isFinite() { [native code] }\nfunction decodeURI() { [native code] }\nfunction encodeURI() { [native code] }\nfunction decodeURIComponent() { [native code] }\nfunction encodeURIComponent() { [native code] }\nfunction Object() { [native code] }\nfunction Function() { [native code] }\nfunction Array() { [native code] }\nfunction String() { [native code] }\nfunction Boolean() { [native code] }\nfunction Number() { [native code] }\nfunction Date() { [native code] }\nfunction RegExp() { [native code] }\nfunction Error() { [native code] }\nfunction EvalError() { [native code] }\nfunction RangeError() { [native code] }\nfunction ReferenceError() { [native code] }\nfunction SyntaxError() { [native code] }\nfunction TypeError() { [native code] }\nfunction URIError() { [native code] }\nfunction toString() { [native code] }\nfunction toLocaleString() { [native code] }\nfunction valueOf() { [native code] }\nfunction hasOwnProperty() { [native code] }\nfunction isPrototypeOf() { [native code] }\nfunction propertyIsEnumerable() { [native code] }\nfunction Function() { [native code] }\nfunction toString() { [native code] }\nfunction apply() { [native code] }\nfunction call() { [native code] }\nfunction Array() { [native code] }\nfunction toString() { [native code] }\nfunction toLocaleString() { [native code] }\nfunction concat() { [native code] }\nfunction join() { [native code] }\nfunction pop() { [native code] }\nfunction push() { [native code] }\nfunction reverse() { [native code] }\nfunction shift() { [native code] }\nfunction slice() { [native code] }\nfunction sort() { [native code] }\nfunction splice() { [native code] }\nfunction unshift() { [native code] }\nfunction String() { [native code] }\nfunction toString() { [native code] }\nfunction valueOf() { [native code] }\nfunction charAt() { [native code] }\nfunction charCodeAt() { [native code] }\nfunction concat() { [native code] }\nfunction indexOf() { [native code] }\nfunction lastIndexOf() { [native code] }\nfunction localeCompare() { [native code] }\nfunction match() { [native code] }\nfunction replace() { [native code] }\nfunction search() { [native code] }\nfunction slice() { [native code] }\nfunction split() { [native code] }\nfunction substring() { [native code] }\nfunction toLowerCase() { [native code] }\nfunction toLocaleLowerCase() { [native code] }\nfunction toUpperCase() { [native code] }\nfunction toLocaleUpperCase() { [native code] }\nfunction anchor() { [native code] }\nfunction big() { [native code] }\nfunction blink() { [native code] }\nfunction bold() { [native code] }\nfunction fixed() { [native code] }\nfunction fontcolor() { [native code] }\nfunction fontsize() { [native code] }\nfunction italics() { [native code] }\nfunction link() { [native code] }\nfunction small() { [native code] }\nfunction strike() { [native code] }\nfunction sub() { [native code] }\nfunction sup() { [native code] }\nfunction substr() { [native code] }\nfunction fromCharCode() { [native code] }\nfunction Boolean() { [native code] }\nfunction toString() { [native code] }\nfunction valueOf() { [native code] }\nfunction Number() { [native code] }\nfunction toString() { [native code] }\nfunction toLocaleString() { [native code] }\nfunction valueOf() { [native code] }\nfunction toFixed() { [native code] }\nfunction toExponential() { [native code] }\nfunction toPrecision() { [native code] }\nfunction abs() { [native code] }\nfunction acos() { [native code] }\nfunction asin() { [native code] }\nfunction atan() { [native code] }\nfunction atan2() { [native code] }\nfunction ceil() { [native code] }\nfunction cos() { [native code] }\nfunction exp() { [native code] }\nfunction floor() { [native code] }\nfunction log() { [native code] }\nfunction max() { [native code] }\nfunction min() { [native code] }\nfunction pow() { [native code] }\nfunction random() { [native code] }\nfunction round() { [native code] }\nfunction sin() { [native code] }\nfunction sqrt() { [native code] }\nfunction tan() { [native code] }\nfunction Date() { [native code] }\nfunction toString() { [native code] }\nfunction toDateString() { [native code] }\nfunction toTimeString() { [native code] }\nfunction toLocaleString() { [native code] }\nfunction toLocaleDateString() { [native code] }\nfunction valueOf() { [native code] }\nfunction getTime() { [native code] }\nfunction getFullYear() { [native code] }\nfunction getUTCFullYear() { [native code] }\nfunction getMonth() { [native code] }\nfunction getUTCMonth() { [native code] }\nfunction getDate() { [native code] }\nfunction getUTCDate() { [native code] }\nfunction getDay() { [native code] }\nfunction getUTCDay() { [native code] }\nfunction getHours() { [native code] }\nfunction getUTCHours() { [native code] }\nfunction getMinutes() { [native code] }\nfunction getUTCMinutes() { [native code] }\nfunction getSeconds() { [native code] }\nfunction getUTCSeconds() { [native code] }\nfunction getMilliseconds() { [native code] }\nfunction getUTCMilliseconds() { [native code] }\nfunction getTimezoneOffset() { [native code] }\nfunction setTime() { [native code] }\nfunction setMilliseconds() { [native code] }\nfunction setUTCMilliseconds() { [native code] }\nfunction setSeconds() { [native code] }\nfunction setUTCSeconds() { [native code] }\nfunction setMinutes() { [native code] }\nfunction setUTCMinutes() { [native code] }\nfunction setHours() { [native code] }\nfunction setUTCHours() { [native code] }\nfunction setDate() { [native code] }\nfunction setUTCDate() { [native code] }\nfunction setMonth() { [native code] }\nfunction setUTCMonth() { [native code] }\nfunction setFullYear() { [native code] }\nfunction setUTCFullYear() { [native code] }\nfunction toUTCString() { [native code] }\nfunction toUTCString() { [native code] }\nfunction toLocaleTimeString() { [native code] }\nfunction toUTCString() { [native code] }\nfunction setYear() { [native code] }\nfunction getYear() { [native code] }\nfunction parse() { [native code] }\nfunction UTC() { [native code] }\nfunction RegExp() { [native code] }\nfunction exec() { [native code] }\nfunction test() { [native code] }\nfunction toString() { [native code] }\nfunction Error() { [native code] }\nError\n\nfunction toString() { [native code] }\n");
