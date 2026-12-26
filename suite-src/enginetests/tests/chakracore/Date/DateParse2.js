/*---
description: chakracore Date/DateParse2.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

﻿myPrint("Phase 1 - known dates");

myPrint("A --");
testDate(new Date(-2012, 1, 2, 1, 2, 3));
testParseDate(new Date(-2012, 1, 2, 1, 2, 3).toString());
testParseDate(new Date(-2012, 1, 2, 1, 2, 3).toUTCString());
testParseDate(new Date(-2012, 1, 2, 1, 2, 3).toISOString());

myPrint("B --");
testDate(new Date(2012, 1, 2, 1, 2, 3));
testParseDate(new Date(2012, 1, 2, 1, 2, 3).toString());
testParseDate(new Date(2012, 1, 2, 1, 2, 3).toUTCString());
testParseDate(new Date(2012, 1, 2, 1, 2, 3).toISOString());

myPrint("C --");
testDate(new Date(99999, 1, 2, 1, 2, 3));
testParseDate(new Date(99999, 1, 2, 1, 2, 3).toString());
testParseDate(new Date(99999, 1, 2, 1, 2, 3).toUTCString());
testParseDate(new Date(99999, 1, 2, 1, 2, 3).toISOString());

myPrint("D --");
testDate(new Date(-99999, 1, 2, 1, 2, 3));
testParseDate(new Date(-99999, 1, 2, 1, 2, 3).toString());
testParseDate(new Date(-99999, 1, 2, 1, 2, 3).toUTCString());
testParseDate(new Date(-99999, 1, 2, 1, 2, 3).toISOString());

myPrint("E --");
testDate(new Date(-12, 1, 2, 1, 2, 3));
testParseDate(new Date(-12, 1, 2, 1, 2, 3).toString());
testParseDate(new Date(-12, 1, 2, 1, 2, 3).toUTCString());
testParseDate(new Date(-12, 1, 2, 1, 2, 3).toISOString());

myPrint("F --");
testDate(new Date(12, 1, 2, 1, 2, 3));
testParseDate(new Date(12, 1, 2, 1, 2, 3).toString());
testParseDate(new Date(12, 1, 2, 1, 2, 3).toUTCString());
testParseDate(new Date(12, 1, 2, 1, 2, 3).toISOString());

myPrint("Phase 2 - parsing sample date strings");
testParseDate("Tue Feb 02 2012 01:02:03 GMT-0800 (Pacific Standard Time)");
testParseDate("Tue Feb 02 2012 01:02:03 GMT+0800 (prisec)");
testParseDate2("Tue Feb 02 2012 01:02:03 GMT+0000", " (ﾊﾇ)");
testParseDate("Tue Feb 02 2012 01:02:03 GMT-0000");
testParseDate("Tue Feb 02 2012 01:02:03 GMT+0430 (prisec@)");
testParseDate("Tue Feb 2 01:02:03 PST 2013 B.C.");
testParseDate("Thu Feb 2 01:02:03 PST 2012");
testParseDate("Thu, 23 Sep -");
testParseDate("Thu, 23 Sep-");
testParseDate("Tue Feb 02 -");
testParseDate("Tue Feb 02-");

function CUT_NAME(str) {
    return str.replace("(PST)", "(Pacific Standard Time)")
              .replace("(PDT)", "(Pacific Daylight Time)");
}

function testDate(date) {
    testParseDate(date.toString());
}

function testParseDate(dateStr) {
    myPrint("Date string:\t\t" + dateStr);
    var d = Date.parse(dateStr);
    testParseDateCore(d);
}

// This is to avoid printing non-printable chars
function testParseDate2(dateStr, appendThis) {
    myPrint("Date string:\t\t" + dateStr);
    var d = Date.parse(dateStr + appendThis);
    testParseDateCore(d);
}

function testParseDateCore(d) {
    myPrint("\t raw:\t\t" + d);
    d = new Date(d);
    myPrint("\t toString:\t" + d.toString());
    myPrint("\t toUTCString:\t" + d.toUTCString());
    myPrint("\t toGMTString:\t" + d.toGMTString());
    if (isNaN(d) === false) {
        myPrint("\t toISOString:\t" + d.toISOString());
        myPrint("\t\t\t" + d.getDate() + " " + d.getTime() + " " + d.getTimezoneOffset());
        myPrint("\t\t\t" + d.getFullYear() + "/" + d.getMonth() + "/" + d.getDay());
        myPrint("\t\t\t" + d.getHours() + ":" + d.getMinutes() + ":" + d.getSeconds() + "." + d.getMilliseconds());
    }
    myPrint("");
}

function myPrint(str) {
    if (WScript.Echo !== undefined) {
        WScript.Echo(CUT_NAME(str));
    }
    else {
        throw "no print!";
    }
}

;__ce.end("Phase 1 - known dates\nA --\nDate string:\t\tTue Feb 02 -2012 01:02:03 GMT-0800 (Pacific Standard Time)\n\t raw:\t\t-125657017077000\n\t toString:\tTue Feb 02 -2012 01:02:03 GMT-0800 (Pacific Standard Time)\n\t toUTCString:\tTue, 02 Feb -2012 09:02:03 GMT\n\t toGMTString:\tTue, 02 Feb -2012 09:02:03 GMT\n\t toISOString:\t-002012-02-02T09:02:03.000Z\n\t\t\t2 -125657017077000 480\n\t\t\t-2012/1/2\n\t\t\t1:2:3.0\n\nDate string:\t\tTue Feb 02 -2012 01:02:03 GMT-0800 (Pacific Standard Time)\n\t raw:\t\t-125657017077000\n\t toString:\tTue Feb 02 -2012 01:02:03 GMT-0800 (Pacific Standard Time)\n\t toUTCString:\tTue, 02 Feb -2012 09:02:03 GMT\n\t toGMTString:\tTue, 02 Feb -2012 09:02:03 GMT\n\t toISOString:\t-002012-02-02T09:02:03.000Z\n\t\t\t2 -125657017077000 480\n\t\t\t-2012/1/2\n\t\t\t1:2:3.0\n\nDate string:\t\tTue, 02 Feb -2012 09:02:03 GMT\n\t raw:\t\t-125657017077000\n\t toString:\tTue Feb 02 -2012 01:02:03 GMT-0800 (Pacific Standard Time)\n\t toUTCString:\tTue, 02 Feb -2012 09:02:03 GMT\n\t toGMTString:\tTue, 02 Feb -2012 09:02:03 GMT\n\t toISOString:\t-002012-02-02T09:02:03.000Z\n\t\t\t2 -125657017077000 480\n\t\t\t-2012/1/2\n\t\t\t1:2:3.0\n\nDate string:\t\t-002012-02-02T09:02:03.000Z\n\t raw:\t\t-125657017077000\n\t toString:\tTue Feb 02 -2012 01:02:03 GMT-0800 (Pacific Standard Time)\n\t toUTCString:\tTue, 02 Feb -2012 09:02:03 GMT\n\t toGMTString:\tTue, 02 Feb -2012 09:02:03 GMT\n\t toISOString:\t-002012-02-02T09:02:03.000Z\n\t\t\t2 -125657017077000 480\n\t\t\t-2012/1/2\n\t\t\t1:2:3.0\n\nB --\nDate string:\t\tThu Feb 02 2012 01:02:03 GMT-0800 (Pacific Standard Time)\n\t raw:\t\t1328173323000\n\t toString:\tThu Feb 02 2012 01:02:03 GMT-0800 (Pacific Standard Time)\n\t toUTCString:\tThu, 02 Feb 2012 09:02:03 GMT\n\t toGMTString:\tThu, 02 Feb 2012 09:02:03 GMT\n\t toISOString:\t2012-02-02T09:02:03.000Z\n\t\t\t2 1328173323000 480\n\t\t\t2012/1/4\n\t\t\t1:2:3.0\n\nDate string:\t\tThu Feb 02 2012 01:02:03 GMT-0800 (Pacific Standard Time)\n\t raw:\t\t1328173323000\n\t toString:\tThu Feb 02 2012 01:02:03 GMT-0800 (Pacific Standard Time)\n\t toUTCString:\tThu, 02 Feb 2012 09:02:03 GMT\n\t toGMTString:\tThu, 02 Feb 2012 09:02:03 GMT\n\t toISOString:\t2012-02-02T09:02:03.000Z\n\t\t\t2 1328173323000 480\n\t\t\t2012/1/4\n\t\t\t1:2:3.0\n\nDate string:\t\tThu, 02 Feb 2012 09:02:03 GMT\n\t raw:\t\t1328173323000\n\t toString:\tThu Feb 02 2012 01:02:03 GMT-0800 (Pacific Standard Time)\n\t toUTCString:\tThu, 02 Feb 2012 09:02:03 GMT\n\t toGMTString:\tThu, 02 Feb 2012 09:02:03 GMT\n\t toISOString:\t2012-02-02T09:02:03.000Z\n\t\t\t2 1328173323000 480\n\t\t\t2012/1/4\n\t\t\t1:2:3.0\n\nDate string:\t\t2012-02-02T09:02:03.000Z\n\t raw:\t\t1328173323000\n\t toString:\tThu Feb 02 2012 01:02:03 GMT-0800 (Pacific Standard Time)\n\t toUTCString:\tThu, 02 Feb 2012 09:02:03 GMT\n\t toGMTString:\tThu, 02 Feb 2012 09:02:03 GMT\n\t toISOString:\t2012-02-02T09:02:03.000Z\n\t\t\t2 1328173323000 480\n\t\t\t2012/1/4\n\t\t\t1:2:3.0\n\nC --\nDate string:\t\tTue Feb 02 99999 01:02:03 GMT-0800 (Pacific Standard Time)\n\t raw:\t\t3093499242123000\n\t toString:\tTue Feb 02 99999 01:02:03 GMT-0800 (Pacific Standard Time)\n\t toUTCString:\tTue, 02 Feb 99999 09:02:03 GMT\n\t toGMTString:\tTue, 02 Feb 99999 09:02:03 GMT\n\t toISOString:\t+099999-02-02T09:02:03.000Z\n\t\t\t2 3093499242123000 480\n\t\t\t99999/1/2\n\t\t\t1:2:3.0\n\nDate string:\t\tTue Feb 02 99999 01:02:03 GMT-0800 (Pacific Standard Time)\n\t raw:\t\t3093499242123000\n\t toString:\tTue Feb 02 99999 01:02:03 GMT-0800 (Pacific Standard Time)\n\t toUTCString:\tTue, 02 Feb 99999 09:02:03 GMT\n\t toGMTString:\tTue, 02 Feb 99999 09:02:03 GMT\n\t toISOString:\t+099999-02-02T09:02:03.000Z\n\t\t\t2 3093499242123000 480\n\t\t\t99999/1/2\n\t\t\t1:2:3.0\n\nDate string:\t\tTue, 02 Feb 99999 09:02:03 GMT\n\t raw:\t\t3093499242123000\n\t toString:\tTue Feb 02 99999 01:02:03 GMT-0800 (Pacific Standard Time)\n\t toUTCString:\tTue, 02 Feb 99999 09:02:03 GMT\n\t toGMTString:\tTue, 02 Feb 99999 09:02:03 GMT\n\t toISOString:\t+099999-02-02T09:02:03.000Z\n\t\t\t2 3093499242123000 480\n\t\t\t99999/1/2\n\t\t\t1:2:3.0\n\nDate string:\t\t+099999-02-02T09:02:03.000Z\n\t raw:\t\t3093499242123000\n\t toString:\tTue Feb 02 99999 01:02:03 GMT-0800 (Pacific Standard Time)\n\t toUTCString:\tTue, 02 Feb 99999 09:02:03 GMT\n\t toGMTString:\tTue, 02 Feb 99999 09:02:03 GMT\n\t toISOString:\t+099999-02-02T09:02:03.000Z\n\t\t\t2 3093499242123000 480\n\t\t\t99999/1/2\n\t\t\t1:2:3.0\n\nD --\nDate string:\t\tFri Feb 02 -99999 01:02:03 GMT-0800 (Pacific Standard Time)\n\t raw:\t\t-3217827999477000\n\t toString:\tFri Feb 02 -99999 01:02:03 GMT-0800 (Pacific Standard Time)\n\t toUTCString:\tFri, 02 Feb -99999 09:02:03 GMT\n\t toGMTString:\tFri, 02 Feb -99999 09:02:03 GMT\n\t toISOString:\t-099999-02-02T09:02:03.000Z\n\t\t\t2 -3217827999477000 480\n\t\t\t-99999/1/5\n\t\t\t1:2:3.0\n\nDate string:\t\tFri Feb 02 -99999 01:02:03 GMT-0800 (Pacific Standard Time)\n\t raw:\t\t-3217827999477000\n\t toString:\tFri Feb 02 -99999 01:02:03 GMT-0800 (Pacific Standard Time)\n\t toUTCString:\tFri, 02 Feb -99999 09:02:03 GMT\n\t toGMTString:\tFri, 02 Feb -99999 09:02:03 GMT\n\t toISOString:\t-099999-02-02T09:02:03.000Z\n\t\t\t2 -3217827999477000 480\n\t\t\t-99999/1/5\n\t\t\t1:2:3.0\n\nDate string:\t\tFri, 02 Feb -99999 09:02:03 GMT\n\t raw:\t\t-3217827999477000\n\t toString:\tFri Feb 02 -99999 01:02:03 GMT-0800 (Pacific Standard Time)\n\t toUTCString:\tFri, 02 Feb -99999 09:02:03 GMT\n\t toGMTString:\tFri, 02 Feb -99999 09:02:03 GMT\n\t toISOString:\t-099999-02-02T09:02:03.000Z\n\t\t\t2 -3217827999477000 480\n\t\t\t-99999/1/5\n\t\t\t1:2:3.0\n\nDate string:\t\t-099999-02-02T09:02:03.000Z\n\t raw:\t\t-3217827999477000\n\t toString:\tFri Feb 02 -99999 01:02:03 GMT-0800 (Pacific Standard Time)\n\t toUTCString:\tFri, 02 Feb -99999 09:02:03 GMT\n\t toGMTString:\tFri, 02 Feb -99999 09:02:03 GMT\n\t toISOString:\t-099999-02-02T09:02:03.000Z\n\t\t\t2 -3217827999477000 480\n\t\t\t-99999/1/5\n\t\t\t1:2:3.0\n\nE --\nDate string:\t\tTue Feb 02 -0012 01:02:03 GMT-0800 (Pacific Standard Time)\n\t raw:\t\t-62543113077000\n\t toString:\tTue Feb 02 -0012 01:02:03 GMT-0800 (Pacific Standard Time)\n\t toUTCString:\tTue, 02 Feb -0012 09:02:03 GMT\n\t toGMTString:\tTue, 02 Feb -0012 09:02:03 GMT\n\t toISOString:\t-000012-02-02T09:02:03.000Z\n\t\t\t2 -62543113077000 480\n\t\t\t-12/1/2\n\t\t\t1:2:3.0\n\nDate string:\t\tTue Feb 02 -0012 01:02:03 GMT-0800 (Pacific Standard Time)\n\t raw:\t\t-62543113077000\n\t toString:\tTue Feb 02 -0012 01:02:03 GMT-0800 (Pacific Standard Time)\n\t toUTCString:\tTue, 02 Feb -0012 09:02:03 GMT\n\t toGMTString:\tTue, 02 Feb -0012 09:02:03 GMT\n\t toISOString:\t-000012-02-02T09:02:03.000Z\n\t\t\t2 -62543113077000 480\n\t\t\t-12/1/2\n\t\t\t1:2:3.0\n\nDate string:\t\tTue, 02 Feb -0012 09:02:03 GMT\n\t raw:\t\t-62543113077000\n\t toString:\tTue Feb 02 -0012 01:02:03 GMT-0800 (Pacific Standard Time)\n\t toUTCString:\tTue, 02 Feb -0012 09:02:03 GMT\n\t toGMTString:\tTue, 02 Feb -0012 09:02:03 GMT\n\t toISOString:\t-000012-02-02T09:02:03.000Z\n\t\t\t2 -62543113077000 480\n\t\t\t-12/1/2\n\t\t\t1:2:3.0\n\nDate string:\t\t-000012-02-02T09:02:03.000Z\n\t raw:\t\t-62543113077000\n\t toString:\tTue Feb 02 -0012 01:02:03 GMT-0800 (Pacific Standard Time)\n\t toUTCString:\tTue, 02 Feb -0012 09:02:03 GMT\n\t toGMTString:\tTue, 02 Feb -0012 09:02:03 GMT\n\t toISOString:\t-000012-02-02T09:02:03.000Z\n\t\t\t2 -62543113077000 480\n\t\t\t-12/1/2\n\t\t\t1:2:3.0\n\nF --\nDate string:\t\tFri Feb 02 1912 01:02:03 GMT-0800 (Pacific Standard Time)\n\t raw:\t\t-1827586677000\n\t toString:\tFri Feb 02 1912 01:02:03 GMT-0800 (Pacific Standard Time)\n\t toUTCString:\tFri, 02 Feb 1912 09:02:03 GMT\n\t toGMTString:\tFri, 02 Feb 1912 09:02:03 GMT\n\t toISOString:\t1912-02-02T09:02:03.000Z\n\t\t\t2 -1827586677000 480\n\t\t\t1912/1/5\n\t\t\t1:2:3.0\n\nDate string:\t\tFri Feb 02 1912 01:02:03 GMT-0800 (Pacific Standard Time)\n\t raw:\t\t-1827586677000\n\t toString:\tFri Feb 02 1912 01:02:03 GMT-0800 (Pacific Standard Time)\n\t toUTCString:\tFri, 02 Feb 1912 09:02:03 GMT\n\t toGMTString:\tFri, 02 Feb 1912 09:02:03 GMT\n\t toISOString:\t1912-02-02T09:02:03.000Z\n\t\t\t2 -1827586677000 480\n\t\t\t1912/1/5\n\t\t\t1:2:3.0\n\nDate string:\t\tFri, 02 Feb 1912 09:02:03 GMT\n\t raw:\t\t-1827586677000\n\t toString:\tFri Feb 02 1912 01:02:03 GMT-0800 (Pacific Standard Time)\n\t toUTCString:\tFri, 02 Feb 1912 09:02:03 GMT\n\t toGMTString:\tFri, 02 Feb 1912 09:02:03 GMT\n\t toISOString:\t1912-02-02T09:02:03.000Z\n\t\t\t2 -1827586677000 480\n\t\t\t1912/1/5\n\t\t\t1:2:3.0\n\nDate string:\t\t1912-02-02T09:02:03.000Z\n\t raw:\t\t-1827586677000\n\t toString:\tFri Feb 02 1912 01:02:03 GMT-0800 (Pacific Standard Time)\n\t toUTCString:\tFri, 02 Feb 1912 09:02:03 GMT\n\t toGMTString:\tFri, 02 Feb 1912 09:02:03 GMT\n\t toISOString:\t1912-02-02T09:02:03.000Z\n\t\t\t2 -1827586677000 480\n\t\t\t1912/1/5\n\t\t\t1:2:3.0\n\nPhase 2 - parsing sample date strings\nDate string:\t\tTue Feb 02 2012 01:02:03 GMT-0800 (Pacific Standard Time)\n\t raw:\t\t1328173323000\n\t toString:\tThu Feb 02 2012 01:02:03 GMT-0800 (Pacific Standard Time)\n\t toUTCString:\tThu, 02 Feb 2012 09:02:03 GMT\n\t toGMTString:\tThu, 02 Feb 2012 09:02:03 GMT\n\t toISOString:\t2012-02-02T09:02:03.000Z\n\t\t\t2 1328173323000 480\n\t\t\t2012/1/4\n\t\t\t1:2:3.0\n\nDate string:\t\tTue Feb 02 2012 01:02:03 GMT+0800 (prisec)\n\t raw:\t\t1328115723000\n\t toString:\tWed Feb 01 2012 09:02:03 GMT-0800 (Pacific Standard Time)\n\t toUTCString:\tWed, 01 Feb 2012 17:02:03 GMT\n\t toGMTString:\tWed, 01 Feb 2012 17:02:03 GMT\n\t toISOString:\t2012-02-01T17:02:03.000Z\n\t\t\t1 1328115723000 480\n\t\t\t2012/1/3\n\t\t\t9:2:3.0\n\nDate string:\t\tTue Feb 02 2012 01:02:03 GMT+0000\n\t raw:\t\t1328144523000\n\t toString:\tWed Feb 01 2012 17:02:03 GMT-0800 (Pacific Standard Time)\n\t toUTCString:\tThu, 02 Feb 2012 01:02:03 GMT\n\t toGMTString:\tThu, 02 Feb 2012 01:02:03 GMT\n\t toISOString:\t2012-02-02T01:02:03.000Z\n\t\t\t1 1328144523000 480\n\t\t\t2012/1/3\n\t\t\t17:2:3.0\n\nDate string:\t\tTue Feb 02 2012 01:02:03 GMT-0000\n\t raw:\t\t1328144523000\n\t toString:\tWed Feb 01 2012 17:02:03 GMT-0800 (Pacific Standard Time)\n\t toUTCString:\tThu, 02 Feb 2012 01:02:03 GMT\n\t toGMTString:\tThu, 02 Feb 2012 01:02:03 GMT\n\t toISOString:\t2012-02-02T01:02:03.000Z\n\t\t\t1 1328144523000 480\n\t\t\t2012/1/3\n\t\t\t17:2:3.0\n\nDate string:\t\tTue Feb 02 2012 01:02:03 GMT+0430 (prisec@)\n\t raw:\t\t1328128323000\n\t toString:\tWed Feb 01 2012 12:32:03 GMT-0800 (Pacific Standard Time)\n\t toUTCString:\tWed, 01 Feb 2012 20:32:03 GMT\n\t toGMTString:\tWed, 01 Feb 2012 20:32:03 GMT\n\t toISOString:\t2012-02-01T20:32:03.000Z\n\t\t\t1 1328128323000 480\n\t\t\t2012/1/3\n\t\t\t12:32:3.0\n\nDate string:\t\tTue Feb 2 01:02:03 PST 2013 B.C.\n\t raw:\t\t-125657017077000\n\t toString:\tTue Feb 02 -2012 01:02:03 GMT-0800 (Pacific Standard Time)\n\t toUTCString:\tTue, 02 Feb -2012 09:02:03 GMT\n\t toGMTString:\tTue, 02 Feb -2012 09:02:03 GMT\n\t toISOString:\t-002012-02-02T09:02:03.000Z\n\t\t\t2 -125657017077000 480\n\t\t\t-2012/1/2\n\t\t\t1:2:3.0\n\nDate string:\t\tThu Feb 2 01:02:03 PST 2012\n\t raw:\t\t1328173323000\n\t toString:\tThu Feb 02 2012 01:02:03 GMT-0800 (Pacific Standard Time)\n\t toUTCString:\tThu, 02 Feb 2012 09:02:03 GMT\n\t toGMTString:\tThu, 02 Feb 2012 09:02:03 GMT\n\t toISOString:\t2012-02-02T09:02:03.000Z\n\t\t\t2 1328173323000 480\n\t\t\t2012/1/4\n\t\t\t1:2:3.0\n\nDate string:\t\tThu, 23 Sep -\n\t raw:\t\tNaN\n\t toString:\tInvalid Date\n\t toUTCString:\tInvalid Date\n\t toGMTString:\tInvalid Date\n\nDate string:\t\tThu, 23 Sep-\n\t raw:\t\tNaN\n\t toString:\tInvalid Date\n\t toUTCString:\tInvalid Date\n\t toGMTString:\tInvalid Date\n\nDate string:\t\tTue Feb 02 -\n\t raw:\t\tNaN\n\t toString:\tInvalid Date\n\t toUTCString:\tInvalid Date\n\t toGMTString:\tInvalid Date\n\nDate string:\t\tTue Feb 02-\n\t raw:\t\tNaN\n\t toString:\tInvalid Date\n\t toUTCString:\tInvalid Date\n\t toGMTString:\tInvalid Date\n\n");
