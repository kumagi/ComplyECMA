/*---
description: chakracore bailout/flags.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

function write(v) { WScript.Echo(v + ""); }

function doEval(str)
{
    //write(str);
    write(str + " : " + eval(str));
}


var overwrite = "hello";

write("Global object builtin properties");

var globProps = [ "NaN", "Infinity", "undefined"];

for(var i=0;i<globProps.length;i++)
{
   doEval("delete " +  globProps[i]);
   doEval(globProps[i]);
}

for(var i=0;i<globProps.length;i++)
{
   doEval(globProps[i] + "= \"hello\";");
   doEval(globProps[i]);
}

write("Math Object builtin properties");

var mathProps = ["PI", "E", "LN10", "LN2", "LOG2E", "LOG10E", "SQRT1_2", "SQRT2"];


for(var i=0;i<mathProps.length;i++)
{
   doEval("Math." + mathProps[i] + " = overwrite");
   doEval("Math." + mathProps[i]);
}

for(var i=0;i<mathProps.length;i++)
{
   doEval("delete Math." +  mathProps[i]);
   doEval("Math." + mathProps[i]);
}

write("Number Object builtin properties");

var numberProps = ["MAX_VALUE", "MIN_VALUE", "NaN", "NEGATIVE_INFINITY", "POSITIVE_INFINITY"];


for(var i=0;i<numberProps.length;i++)
{
   doEval("Number." + numberProps[i] + " = overwrite");
   doEval("Number." + numberProps[i]);
}

for(var i=0;i<mathProps.length;i++)
{
   doEval("delete Number." +  numberProps[i]);
   doEval("Number." + numberProps[i]);
}

;__ce.end("Global object builtin properties\ndelete NaN : false\nNaN : NaN\ndelete Infinity : false\nInfinity : Infinity\ndelete undefined : false\nundefined : undefined\nNaN= \"hello\"; : hello\nNaN : NaN\nInfinity= \"hello\"; : hello\nInfinity : Infinity\nundefined= \"hello\"; : hello\nundefined : undefined\nMath Object builtin properties\nMath.PI = overwrite : hello\nMath.PI : 3.141592653589793\nMath.E = overwrite : hello\nMath.E : 2.718281828459045\nMath.LN10 = overwrite : hello\nMath.LN10 : 2.302585092994046\nMath.LN2 = overwrite : hello\nMath.LN2 : 0.6931471805599453\nMath.LOG2E = overwrite : hello\nMath.LOG2E : 1.4426950408889633\nMath.LOG10E = overwrite : hello\nMath.LOG10E : 0.4342944819032518\nMath.SQRT1_2 = overwrite : hello\nMath.SQRT1_2 : 0.7071067811865476\nMath.SQRT2 = overwrite : hello\nMath.SQRT2 : 1.4142135623730951\ndelete Math.PI : false\nMath.PI : 3.141592653589793\ndelete Math.E : false\nMath.E : 2.718281828459045\ndelete Math.LN10 : false\nMath.LN10 : 2.302585092994046\ndelete Math.LN2 : false\nMath.LN2 : 0.6931471805599453\ndelete Math.LOG2E : false\nMath.LOG2E : 1.4426950408889633\ndelete Math.LOG10E : false\nMath.LOG10E : 0.4342944819032518\ndelete Math.SQRT1_2 : false\nMath.SQRT1_2 : 0.7071067811865476\ndelete Math.SQRT2 : false\nMath.SQRT2 : 1.4142135623730951\nNumber Object builtin properties\nNumber.MAX_VALUE = overwrite : hello\nNumber.MAX_VALUE : 1.7976931348623157e+308\nNumber.MIN_VALUE = overwrite : hello\nNumber.MIN_VALUE : 5e-324\nNumber.NaN = overwrite : hello\nNumber.NaN : NaN\nNumber.NEGATIVE_INFINITY = overwrite : hello\nNumber.NEGATIVE_INFINITY : -Infinity\nNumber.POSITIVE_INFINITY = overwrite : hello\nNumber.POSITIVE_INFINITY : Infinity\ndelete Number.MAX_VALUE : false\nNumber.MAX_VALUE : 1.7976931348623157e+308\ndelete Number.MIN_VALUE : false\nNumber.MIN_VALUE : 5e-324\ndelete Number.NaN : false\nNumber.NaN : NaN\ndelete Number.NEGATIVE_INFINITY : false\nNumber.NEGATIVE_INFINITY : -Infinity\ndelete Number.POSITIVE_INFINITY : false\nNumber.POSITIVE_INFINITY : Infinity\ndelete Number.undefined : true\nNumber.undefined : undefined\ndelete Number.undefined : true\nNumber.undefined : undefined\ndelete Number.undefined : true\nNumber.undefined : undefined\n");
