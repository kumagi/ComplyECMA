/*---
description: chakracore Optimizer/StrengthReduction.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

function TestMulSmall(){
    var i, x, y;
    var A = new Array(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);

    // with OF check
    for (i = 0; i < A.length; i++){
        x = (A[i] * -3);
        WScript.Echo("TestMul(OF): " + A[i] + "*-3 = " + x);

        y = x;
        x = (x * -3);
        WScript.Echo("TestMul(OF): " + y + "*-3 = " + x);

        x = (A[i] * -2);
        WScript.Echo("TestMul(OF): " + A[i] + "*-2 = " + x);

        y = x;
        x = (x * -2);
        WScript.Echo("TestMul(OF): " + y + "*-2 = " + x);

        x = (A[i] * -1);
        WScript.Echo("TestMul(OF): " + A[i] + "*-1 = " + x);

        y = x;
        x = (x * -1);
        WScript.Echo("TestMul(OF): " + y + "*-1 = " + x);

        x = (A[i] * 0);
        WScript.Echo("TestMul(OF): " + A[i] + "*0 = " + x);

        y = x;
        x = (x * 0);
        WScript.Echo("TestMul(OF): " + y + "*0 = " + x);

        x = (A[i] * 1);
        WScript.Echo("TestMul(OF): " + A[i] + "*1 = " + x);

        y = x;
        x = (x * 1);
        WScript.Echo("TestMul(OF): " + y + "*1 = " + x);

        x = (A[i] * 2);
        WScript.Echo("TestMul(OF): " + A[i] + "*2 = " + x);

        y = x;
        x = (x * 2);
        WScript.Echo("TestMul(OF): " + y+ "*2 = " + x);

        x = (A[i] * 3);
        WScript.Echo("TestMul(OF): " + A[i] + "*3 = " + x);

        y = x;
        x = (x * 3);
        WScript.Echo("TestMul(OF): " + y+ "*3= " + x);
    }

    // without OF check
    for (i = 1; i < 10; i++){
        x = (i * -3);
        WScript.Echo("TestMul(NOF): " + i + "*-3 = " + x);

        y = x;
        x = (x * -3);
        WScript.Echo("TestMul(NOF): " + y + "*-3 = " + x);

        x = (i * -2);
        WScript.Echo("TestMul(NOF): " + i + "*-2 = " + x);

        y = x;
        x = (x * -2);
        WScript.Echo("TestMul(NOF): " + y + "*-2 = " + x);

        x = (i * -1);
        WScript.Echo("TestMul(NOF): " + i + "*-1 = " + x);

        y = x;
        x = (x * -1);
        WScript.Echo("TestMul(NOF): " + y + "*-1 = " + x);

        x = (i * 0);
        WScript.Echo("TestMul(NOF): " + i + "*0 = " + x);

        y = x;
        x = (x * -0);
        WScript.Echo("TestMul(NOF): " + y + "*-0 = " + x);

        x = (i * 1);
        WScript.Echo("TestMul(NOF): " + i + "*1 = " + x);

        y = x;
        x = (x * 1);
        WScript.Echo("TestMul(NOF): " + y + "*1 = " + x);

        x = (i * 2);
        WScript.Echo("TestMul(NOF): " + i + "*2 = " + x);

        y = x;
        x = (x * 2);
        WScript.Echo("TestMul(NOF): " + y + "*2 = " + x);

        x = (i * 3);
        WScript.Echo("TestMul(NOF): " + i + "*3 = " + x);

        y = x;
        x = (x * 3);
        WScript.Echo("TestMul(NOF): " + y + "*3 = " + x);
    }
}

function TestMulLarge(){
    var X = new Array();
    var Y = new Array();
    var y;
    var i, j;
    // All without OF check
    // -(2^i)
    for (i = 1; i < 10; i++){
        X[2] = i * -4;
        X[3] = i * -8;
        X[4] = i * -16;
        X[5] = i * -32;
        X[6] = i * -64;
        X[7] = i * -128;
        X[8] = i * -256;
        X[9] = i * -512;
        X[10] = i * -1024;
        X[11] = i * -2048;
        X[12] = i * -4096;
        X[13] = i * -8192;
        X[14] = i * -16384;

        for (j = 2; j < X.length; j++)
            WScript.Echo("TestMul(NOF): " + i + "*-" + Math.pow(2, j) + " = " + X[j]);
    }

    // 2 ^ i
    for (i = 1; i < 10; i++){
        X[2] = i * 4;
        X[3] = i * 8;
        X[4] = i * 16;
        X[5] = i * 32;
        X[6] = i * 64;
        X[7] = i * 128;
        X[8] = i * 256;
        X[9] = i * 512;
        X[10] = i * 1024;
        X[11] = i * 2048;
        X[12] = i * 4096;
        X[13] = i * 8192;
        X[14] = i * 16384;

        for (j = 2; j < X.length; j++)
            WScript.Echo("TestMul(NOF): " + i + "*" + Math.pow(2, j) + " = " + X[j]);
    }

    // 2 ^ i + 1
    for (i = 1; i < 10; i++){
        X[2] = i * 5;
        X[3] = i * 9;
        X[4] = i * 17;
        X[5] = i * 33;
        X[6] = i * 65;
        X[7] = i * 129;
        X[8] = i * 257;
        X[9] = i * 513;
        X[10] = i * 1025;
        X[11] = i * 2049;
        X[12] = i * 4097;
        X[13] = i * 8193;
        X[14] = i * 16385;

        for (j = 2; j < X.length; j++)
            WScript.Echo("TestMul(NOF): " + i + "*" + (Math.pow(2, j) + 1) + " = " + X[j]);
    }

    // 2 ^ i - 1
    for (i = 1; i < 10; i++){
        X[2] = i * 3;
        X[3] = i * 7;
        X[4] = i * 15;
        X[5] = i * 31;
        X[6] = i * 63;
        X[7] = i * 127;
        X[8] = i * 255;
        X[9] = i * 511;
        X[10] = i * 1023;
        X[11] = i * 2047;
        X[12] = i * 4095;
        X[13] = i * 8191;
        X[14] = i * 16383;

        for (j = 2; j < X.length; j++)
            WScript.Echo("TestMul(NOF): " + i + "*" + (Math.pow(2, j) - 1)+ " = " + X[j]);
    }
}

function TestRem(){
    var A = new Array(10243, -2238, 324, -153, 449, -1042, 999, -4408, 1022, -112);
    var X = new Array();
    var i, j;

    for (i = 0; i < A.length; i++){
        X[2] = A[i] % 4
        X[3] = A[i] % 8
        X[4] = A[i] % 16
        X[5] = A[i] % 32
        X[6] = A[i] % 64
        X[7] = A[i] % 128
        X[8] = A[i] % 256
        X[9] = A[i] % 512
        X[10] = A[i] % 1024
        X[11] = A[i] % 2048
        X[12] = A[i] % 4096
        X[13] = A[i] % 8192
        X[14] = A[i] % 16384

        for (j = 2; j < X.length; j++)
            WScript.Echo("TestRem: " + A[i] + "%" + Math.pow(2, j) +" = " + X[j]);
    }
}

function test0(){
  var e = 1;
  e =359356164.1;
  e >>=2;
  e *=3;
  WScript.Echo("e = " + (e|0));

  e =359356164.1;
  e >>=2;
  e *=-3;
  WScript.Echo("e = " + (e|0));

  e =359356164.1;
  e >>=4;
  e *=5;
  WScript.Echo("e = " + (e|0));

  e =359356164.1;
  e >>=4;
  e *=-5;
  WScript.Echo("e = " + (e|0));

  e =359356164.1;
  e >>=8;
  e *=7;
  WScript.Echo("e = " + (e|0));

  e =359356164.1;
  e >>=8;
  e *=-7;
  WScript.Echo("e = " + (e|0));

  e =359356164.1;
  e >>=10;
  e *=17;
  WScript.Echo("e = " + (e|0));

  e =359356164.1;
  e >>=10;
  e *=-17;
  WScript.Echo("e = " + (e|0));
};

TestMulSmall();
TestMulSmall();
WScript.Echo("TestMulSmall done");

TestMulLarge();
TestMulLarge();
WScript.Echo("TestMulLarge done");

TestRem();
TestRem();
WScript.Echo("TestRem done");

test0()
test0();
WScript.Echo("Bug 326533 Test done");

;__ce.end("TestMul(OF): 1*-3 = -3\nTestMul(OF): -3*-3 = 9\nTestMul(OF): 1*-2 = -2\nTestMul(OF): -2*-2 = 4\nTestMul(OF): 1*-1 = -1\nTestMul(OF): -1*-1 = 1\nTestMul(OF): 1*0 = 0\nTestMul(OF): 0*0 = 0\nTestMul(OF): 1*1 = 1\nTestMul(OF): 1*1 = 1\nTestMul(OF): 1*2 = 2\nTestMul(OF): 2*2 = 4\nTestMul(OF): 1*3 = 3\nTestMul(OF): 3*3= 9\nTestMul(OF): 2*-3 = -6\nTestMul(OF): -6*-3 = 18\nTestMul(OF): 2*-2 = -4\nTestMul(OF): -4*-2 = 8\nTestMul(OF): 2*-1 = -2\nTestMul(OF): -2*-1 = 2\nTestMul(OF): 2*0 = 0\nTestMul(OF): 0*0 = 0\nTestMul(OF): 2*1 = 2\nTestMul(OF): 2*1 = 2\nTestMul(OF): 2*2 = 4\nTestMul(OF): 4*2 = 8\nTestMul(OF): 2*3 = 6\nTestMul(OF): 6*3= 18\nTestMul(OF): 3*-3 = -9\nTestMul(OF): -9*-3 = 27\nTestMul(OF): 3*-2 = -6\nTestMul(OF): -6*-2 = 12\nTestMul(OF): 3*-1 = -3\nTestMul(OF): -3*-1 = 3\nTestMul(OF): 3*0 = 0\nTestMul(OF): 0*0 = 0\nTestMul(OF): 3*1 = 3\nTestMul(OF): 3*1 = 3\nTestMul(OF): 3*2 = 6\nTestMul(OF): 6*2 = 12\nTestMul(OF): 3*3 = 9\nTestMul(OF): 9*3= 27\nTestMul(OF): 4*-3 = -12\nTestMul(OF): -12*-3 = 36\nTestMul(OF): 4*-2 = -8\nTestMul(OF): -8*-2 = 16\nTestMul(OF): 4*-1 = -4\nTestMul(OF): -4*-1 = 4\nTestMul(OF): 4*0 = 0\nTestMul(OF): 0*0 = 0\nTestMul(OF): 4*1 = 4\nTestMul(OF): 4*1 = 4\nTestMul(OF): 4*2 = 8\nTestMul(OF): 8*2 = 16\nTestMul(OF): 4*3 = 12\nTestMul(OF): 12*3= 36\nTestMul(OF): 5*-3 = -15\nTestMul(OF): -15*-3 = 45\nTestMul(OF): 5*-2 = -10\nTestMul(OF): -10*-2 = 20\nTestMul(OF): 5*-1 = -5\nTestMul(OF): -5*-1 = 5\nTestMul(OF): 5*0 = 0\nTestMul(OF): 0*0 = 0\nTestMul(OF): 5*1 = 5\nTestMul(OF): 5*1 = 5\nTestMul(OF): 5*2 = 10\nTestMul(OF): 10*2 = 20\nTestMul(OF): 5*3 = 15\nTestMul(OF): 15*3= 45\nTestMul(OF): 6*-3 = -18\nTestMul(OF): -18*-3 = 54\nTestMul(OF): 6*-2 = -12\nTestMul(OF): -12*-2 = 24\nTestMul(OF): 6*-1 = -6\nTestMul(OF): -6*-1 = 6\nTestMul(OF): 6*0 = 0\nTestMul(OF): 0*0 = 0\nTestMul(OF): 6*1 = 6\nTestMul(OF): 6*1 = 6\nTestMul(OF): 6*2 = 12\nTestMul(OF): 12*2 = 24\nTestMul(OF): 6*3 = 18\nTestMul(OF): 18*3= 54\nTestMul(OF): 7*-3 = -21\nTestMul(OF): -21*-3 = 63\nTestMul(OF): 7*-2 = -14\nTestMul(OF): -14*-2 = 28\nTestMul(OF): 7*-1 = -7\nTestMul(OF): -7*-1 = 7\nTestMul(OF): 7*0 = 0\nTestMul(OF): 0*0 = 0\nTestMul(OF): 7*1 = 7\nTestMul(OF): 7*1 = 7\nTestMul(OF): 7*2 = 14\nTestMul(OF): 14*2 = 28\nTestMul(OF): 7*3 = 21\nTestMul(OF): 21*3= 63\nTestMul(OF): 8*-3 = -24\nTestMul(OF): -24*-3 = 72\nTestMul(OF): 8*-2 = -16\nTestMul(OF): -16*-2 = 32\nTestMul(OF): 8*-1 = -8\nTestMul(OF): -8*-1 = 8\nTestMul(OF): 8*0 = 0\nTestMul(OF): 0*0 = 0\nTestMul(OF): 8*1 = 8\nTestMul(OF): 8*1 = 8\nTestMul(OF): 8*2 = 16\nTestMul(OF): 16*2 = 32\nTestMul(OF): 8*3 = 24\nTestMul(OF): 24*3= 72\nTestMul(OF): 9*-3 = -27\nTestMul(OF): -27*-3 = 81\nTestMul(OF): 9*-2 = -18\nTestMul(OF): -18*-2 = 36\nTestMul(OF): 9*-1 = -9\nTestMul(OF): -9*-1 = 9\nTestMul(OF): 9*0 = 0\nTestMul(OF): 0*0 = 0\nTestMul(OF): 9*1 = 9\nTestMul(OF): 9*1 = 9\nTestMul(OF): 9*2 = 18\nTestMul(OF): 18*2 = 36\nTestMul(OF): 9*3 = 27\nTestMul(OF): 27*3= 81\nTestMul(OF): 10*-3 = -30\nTestMul(OF): -30*-3 = 90\nTestMul(OF): 10*-2 = -20\nTestMul(OF): -20*-2 = 40\nTestMul(OF): 10*-1 = -10\nTestMul(OF): -10*-1 = 10\nTestMul(OF): 10*0 = 0\nTestMul(OF): 0*0 = 0\nTestMul(OF): 10*1 = 10\nTestMul(OF): 10*1 = 10\nTestMul(OF): 10*2 = 20\nTestMul(OF): 20*2 = 40\nTestMul(OF): 10*3 = 30\nTestMul(OF): 30*3= 90\nTestMul(NOF): 1*-3 = -3\nTestMul(NOF): -3*-3 = 9\nTestMul(NOF): 1*-2 = -2\nTestMul(NOF): -2*-2 = 4\nTestMul(NOF): 1*-1 = -1\nTestMul(NOF): -1*-1 = 1\nTestMul(NOF): 1*0 = 0\nTestMul(NOF): 0*-0 = 0\nTestMul(NOF): 1*1 = 1\nTestMul(NOF): 1*1 = 1\nTestMul(NOF): 1*2 = 2\nTestMul(NOF): 2*2 = 4\nTestMul(NOF): 1*3 = 3\nTestMul(NOF): 3*3 = 9\nTestMul(NOF): 2*-3 = -6\nTestMul(NOF): -6*-3 = 18\nTestMul(NOF): 2*-2 = -4\nTestMul(NOF): -4*-2 = 8\nTestMul(NOF): 2*-1 = -2\nTestMul(NOF): -2*-1 = 2\nTestMul(NOF): 2*0 = 0\nTestMul(NOF): 0*-0 = 0\nTestMul(NOF): 2*1 = 2\nTestMul(NOF): 2*1 = 2\nTestMul(NOF): 2*2 = 4\nTestMul(NOF): 4*2 = 8\nTestMul(NOF): 2*3 = 6\nTestMul(NOF): 6*3 = 18\nTestMul(NOF): 3*-3 = -9\nTestMul(NOF): -9*-3 = 27\nTestMul(NOF): 3*-2 = -6\nTestMul(NOF): -6*-2 = 12\nTestMul(NOF): 3*-1 = -3\nTestMul(NOF): -3*-1 = 3\nTestMul(NOF): 3*0 = 0\nTestMul(NOF): 0*-0 = 0\nTestMul(NOF): 3*1 = 3\nTestMul(NOF): 3*1 = 3\nTestMul(NOF): 3*2 = 6\nTestMul(NOF): 6*2 = 12\nTestMul(NOF): 3*3 = 9\nTestMul(NOF): 9*3 = 27\nTestMul(NOF): 4*-3 = -12\nTestMul(NOF): -12*-3 = 36\nTestMul(NOF): 4*-2 = -8\nTestMul(NOF): -8*-2 = 16\nTestMul(NOF): 4*-1 = -4\nTestMul(NOF): -4*-1 = 4\nTestMul(NOF): 4*0 = 0\nTestMul(NOF): 0*-0 = 0\nTestMul(NOF): 4*1 = 4\nTestMul(NOF): 4*1 = 4\nTestMul(NOF): 4*2 = 8\nTestMul(NOF): 8*2 = 16\nTestMul(NOF): 4*3 = 12\nTestMul(NOF): 12*3 = 36\nTestMul(NOF): 5*-3 = -15\nTestMul(NOF): -15*-3 = 45\nTestMul(NOF): 5*-2 = -10\nTestMul(NOF): -10*-2 = 20\nTestMul(NOF): 5*-1 = -5\nTestMul(NOF): -5*-1 = 5\nTestMul(NOF): 5*0 = 0\nTestMul(NOF): 0*-0 = 0\nTestMul(NOF): 5*1 = 5\nTestMul(NOF): 5*1 = 5\nTestMul(NOF): 5*2 = 10\nTestMul(NOF): 10*2 = 20\nTestMul(NOF): 5*3 = 15\nTestMul(NOF): 15*3 = 45\nTestMul(NOF): 6*-3 = -18\nTestMul(NOF): -18*-3 = 54\nTestMul(NOF): 6*-2 = -12\nTestMul(NOF): -12*-2 = 24\nTestMul(NOF): 6*-1 = -6\nTestMul(NOF): -6*-1 = 6\nTestMul(NOF): 6*0 = 0\nTestMul(NOF): 0*-0 = 0\nTestMul(NOF): 6*1 = 6\nTestMul(NOF): 6*1 = 6\nTestMul(NOF): 6*2 = 12\nTestMul(NOF): 12*2 = 24\nTestMul(NOF): 6*3 = 18\nTestMul(NOF): 18*3 = 54\nTestMul(NOF): 7*-3 = -21\nTestMul(NOF): -21*-3 = 63\nTestMul(NOF): 7*-2 = -14\nTestMul(NOF): -14*-2 = 28\nTestMul(NOF): 7*-1 = -7\nTestMul(NOF): -7*-1 = 7\nTestMul(NOF): 7*0 = 0\nTestMul(NOF): 0*-0 = 0\nTestMul(NOF): 7*1 = 7\nTestMul(NOF): 7*1 = 7\nTestMul(NOF): 7*2 = 14\nTestMul(NOF): 14*2 = 28\nTestMul(NOF): 7*3 = 21\nTestMul(NOF): 21*3 = 63\nTestMul(NOF): 8*-3 = -24\nTestMul(NOF): -24*-3 = 72\nTestMul(NOF): 8*-2 = -16\nTestMul(NOF): -16*-2 = 32\nTestMul(NOF): 8*-1 = -8\nTestMul(NOF): -8*-1 = 8\nTestMul(NOF): 8*0 = 0\nTestMul(NOF): 0*-0 = 0\nTestMul(NOF): 8*1 = 8\nTestMul(NOF): 8*1 = 8\nTestMul(NOF): 8*2 = 16\nTestMul(NOF): 16*2 = 32\nTestMul(NOF): 8*3 = 24\nTestMul(NOF): 24*3 = 72\nTestMul(NOF): 9*-3 = -27\nTestMul(NOF): -27*-3 = 81\nTestMul(NOF): 9*-2 = -18\nTestMul(NOF): -18*-2 = 36\nTestMul(NOF): 9*-1 = -9\nTestMul(NOF): -9*-1 = 9\nTestMul(NOF): 9*0 = 0\nTestMul(NOF): 0*-0 = 0\nTestMul(NOF): 9*1 = 9\nTestMul(NOF): 9*1 = 9\nTestMul(NOF): 9*2 = 18\nTestMul(NOF): 18*2 = 36\nTestMul(NOF): 9*3 = 27\nTestMul(NOF): 27*3 = 81\nTestMul(OF): 1*-3 = -3\nTestMul(OF): -3*-3 = 9\nTestMul(OF): 1*-2 = -2\nTestMul(OF): -2*-2 = 4\nTestMul(OF): 1*-1 = -1\nTestMul(OF): -1*-1 = 1\nTestMul(OF): 1*0 = 0\nTestMul(OF): 0*0 = 0\nTestMul(OF): 1*1 = 1\nTestMul(OF): 1*1 = 1\nTestMul(OF): 1*2 = 2\nTestMul(OF): 2*2 = 4\nTestMul(OF): 1*3 = 3\nTestMul(OF): 3*3= 9\nTestMul(OF): 2*-3 = -6\nTestMul(OF): -6*-3 = 18\nTestMul(OF): 2*-2 = -4\nTestMul(OF): -4*-2 = 8\nTestMul(OF): 2*-1 = -2\nTestMul(OF): -2*-1 = 2\nTestMul(OF): 2*0 = 0\nTestMul(OF): 0*0 = 0\nTestMul(OF): 2*1 = 2\nTestMul(OF): 2*1 = 2\nTestMul(OF): 2*2 = 4\nTestMul(OF): 4*2 = 8\nTestMul(OF): 2*3 = 6\nTestMul(OF): 6*3= 18\nTestMul(OF): 3*-3 = -9\nTestMul(OF): -9*-3 = 27\nTestMul(OF): 3*-2 = -6\nTestMul(OF): -6*-2 = 12\nTestMul(OF): 3*-1 = -3\nTestMul(OF): -3*-1 = 3\nTestMul(OF): 3*0 = 0\nTestMul(OF): 0*0 = 0\nTestMul(OF): 3*1 = 3\nTestMul(OF): 3*1 = 3\nTestMul(OF): 3*2 = 6\nTestMul(OF): 6*2 = 12\nTestMul(OF): 3*3 = 9\nTestMul(OF): 9*3= 27\nTestMul(OF): 4*-3 = -12\nTestMul(OF): -12*-3 = 36\nTestMul(OF): 4*-2 = -8\nTestMul(OF): -8*-2 = 16\nTestMul(OF): 4*-1 = -4\nTestMul(OF): -4*-1 = 4\nTestMul(OF): 4*0 = 0\nTestMul(OF): 0*0 = 0\nTestMul(OF): 4*1 = 4\nTestMul(OF): 4*1 = 4\nTestMul(OF): 4*2 = 8\nTestMul(OF): 8*2 = 16\nTestMul(OF): 4*3 = 12\nTestMul(OF): 12*3= 36\nTestMul(OF): 5*-3 = -15\nTestMul(OF): -15*-3 = 45\nTestMul(OF): 5*-2 = -10\nTestMul(OF): -10*-2 = 20\nTestMul(OF): 5*-1 = -5\nTestMul(OF): -5*-1 = 5\nTestMul(OF): 5*0 = 0\nTestMul(OF): 0*0 = 0\nTestMul(OF): 5*1 = 5\nTestMul(OF): 5*1 = 5\nTestMul(OF): 5*2 = 10\nTestMul(OF): 10*2 = 20\nTestMul(OF): 5*3 = 15\nTestMul(OF): 15*3= 45\nTestMul(OF): 6*-3 = -18\nTestMul(OF): -18*-3 = 54\nTestMul(OF): 6*-2 = -12\nTestMul(OF): -12*-2 = 24\nTestMul(OF): 6*-1 = -6\nTestMul(OF): -6*-1 = 6\nTestMul(OF): 6*0 = 0\nTestMul(OF): 0*0 = 0\nTestMul(OF): 6*1 = 6\nTestMul(OF): 6*1 = 6\nTestMul(OF): 6*2 = 12\nTestMul(OF): 12*2 = 24\nTestMul(OF): 6*3 = 18\nTestMul(OF): 18*3= 54\nTestMul(OF): 7*-3 = -21\nTestMul(OF): -21*-3 = 63\nTestMul(OF): 7*-2 = -14\nTestMul(OF): -14*-2 = 28\nTestMul(OF): 7*-1 = -7\nTestMul(OF): -7*-1 = 7\nTestMul(OF): 7*0 = 0\nTestMul(OF): 0*0 = 0\nTestMul(OF): 7*1 = 7\nTestMul(OF): 7*1 = 7\nTestMul(OF): 7*2 = 14\nTestMul(OF): 14*2 = 28\nTestMul(OF): 7*3 = 21\nTestMul(OF): 21*3= 63\nTestMul(OF): 8*-3 = -24\nTestMul(OF): -24*-3 = 72\nTestMul(OF): 8*-2 = -16\nTestMul(OF): -16*-2 = 32\nTestMul(OF): 8*-1 = -8\nTestMul(OF): -8*-1 = 8\nTestMul(OF): 8*0 = 0\nTestMul(OF): 0*0 = 0\nTestMul(OF): 8*1 = 8\nTestMul(OF): 8*1 = 8\nTestMul(OF): 8*2 = 16\nTestMul(OF): 16*2 = 32\nTestMul(OF): 8*3 = 24\nTestMul(OF): 24*3= 72\nTestMul(OF): 9*-3 = -27\nTestMul(OF): -27*-3 = 81\nTestMul(OF): 9*-2 = -18\nTestMul(OF): -18*-2 = 36\nTestMul(OF): 9*-1 = -9\nTestMul(OF): -9*-1 = 9\nTestMul(OF): 9*0 = 0\nTestMul(OF): 0*0 = 0\nTestMul(OF): 9*1 = 9\nTestMul(OF): 9*1 = 9\nTestMul(OF): 9*2 = 18\nTestMul(OF): 18*2 = 36\nTestMul(OF): 9*3 = 27\nTestMul(OF): 27*3= 81\nTestMul(OF): 10*-3 = -30\nTestMul(OF): -30*-3 = 90\nTestMul(OF): 10*-2 = -20\nTestMul(OF): -20*-2 = 40\nTestMul(OF): 10*-1 = -10\nTestMul(OF): -10*-1 = 10\nTestMul(OF): 10*0 = 0\nTestMul(OF): 0*0 = 0\nTestMul(OF): 10*1 = 10\nTestMul(OF): 10*1 = 10\nTestMul(OF): 10*2 = 20\nTestMul(OF): 20*2 = 40\nTestMul(OF): 10*3 = 30\nTestMul(OF): 30*3= 90\nTestMul(NOF): 1*-3 = -3\nTestMul(NOF): -3*-3 = 9\nTestMul(NOF): 1*-2 = -2\nTestMul(NOF): -2*-2 = 4\nTestMul(NOF): 1*-1 = -1\nTestMul(NOF): -1*-1 = 1\nTestMul(NOF): 1*0 = 0\nTestMul(NOF): 0*-0 = 0\nTestMul(NOF): 1*1 = 1\nTestMul(NOF): 1*1 = 1\nTestMul(NOF): 1*2 = 2\nTestMul(NOF): 2*2 = 4\nTestMul(NOF): 1*3 = 3\nTestMul(NOF): 3*3 = 9\nTestMul(NOF): 2*-3 = -6\nTestMul(NOF): -6*-3 = 18\nTestMul(NOF): 2*-2 = -4\nTestMul(NOF): -4*-2 = 8\nTestMul(NOF): 2*-1 = -2\nTestMul(NOF): -2*-1 = 2\nTestMul(NOF): 2*0 = 0\nTestMul(NOF): 0*-0 = 0\nTestMul(NOF): 2*1 = 2\nTestMul(NOF): 2*1 = 2\nTestMul(NOF): 2*2 = 4\nTestMul(NOF): 4*2 = 8\nTestMul(NOF): 2*3 = 6\nTestMul(NOF): 6*3 = 18\nTestMul(NOF): 3*-3 = -9\nTestMul(NOF): -9*-3 = 27\nTestMul(NOF): 3*-2 = -6\nTestMul(NOF): -6*-2 = 12\nTestMul(NOF): 3*-1 = -3\nTestMul(NOF): -3*-1 = 3\nTestMul(NOF): 3*0 = 0\nTestMul(NOF): 0*-0 = 0\nTestMul(NOF): 3*1 = 3\nTestMul(NOF): 3*1 = 3\nTestMul(NOF): 3*2 = 6\nTestMul(NOF): 6*2 = 12\nTestMul(NOF): 3*3 = 9\nTestMul(NOF): 9*3 = 27\nTestMul(NOF): 4*-3 = -12\nTestMul(NOF): -12*-3 = 36\nTestMul(NOF): 4*-2 = -8\nTestMul(NOF): -8*-2 = 16\nTestMul(NOF): 4*-1 = -4\nTestMul(NOF): -4*-1 = 4\nTestMul(NOF): 4*0 = 0\nTestMul(NOF): 0*-0 = 0\nTestMul(NOF): 4*1 = 4\nTestMul(NOF): 4*1 = 4\nTestMul(NOF): 4*2 = 8\nTestMul(NOF): 8*2 = 16\nTestMul(NOF): 4*3 = 12\nTestMul(NOF): 12*3 = 36\nTestMul(NOF): 5*-3 = -15\nTestMul(NOF): -15*-3 = 45\nTestMul(NOF): 5*-2 = -10\nTestMul(NOF): -10*-2 = 20\nTestMul(NOF): 5*-1 = -5\nTestMul(NOF): -5*-1 = 5\nTestMul(NOF): 5*0 = 0\nTestMul(NOF): 0*-0 = 0\nTestMul(NOF): 5*1 = 5\nTestMul(NOF): 5*1 = 5\nTestMul(NOF): 5*2 = 10\nTestMul(NOF): 10*2 = 20\nTestMul(NOF): 5*3 = 15\nTestMul(NOF): 15*3 = 45\nTestMul(NOF): 6*-3 = -18\nTestMul(NOF): -18*-3 = 54\nTestMul(NOF): 6*-2 = -12\nTestMul(NOF): -12*-2 = 24\nTestMul(NOF): 6*-1 = -6\nTestMul(NOF): -6*-1 = 6\nTestMul(NOF): 6*0 = 0\nTestMul(NOF): 0*-0 = 0\nTestMul(NOF): 6*1 = 6\nTestMul(NOF): 6*1 = 6\nTestMul(NOF): 6*2 = 12\nTestMul(NOF): 12*2 = 24\nTestMul(NOF): 6*3 = 18\nTestMul(NOF): 18*3 = 54\nTestMul(NOF): 7*-3 = -21\nTestMul(NOF): -21*-3 = 63\nTestMul(NOF): 7*-2 = -14\nTestMul(NOF): -14*-2 = 28\nTestMul(NOF): 7*-1 = -7\nTestMul(NOF): -7*-1 = 7\nTestMul(NOF): 7*0 = 0\nTestMul(NOF): 0*-0 = 0\nTestMul(NOF): 7*1 = 7\nTestMul(NOF): 7*1 = 7\nTestMul(NOF): 7*2 = 14\nTestMul(NOF): 14*2 = 28\nTestMul(NOF): 7*3 = 21\nTestMul(NOF): 21*3 = 63\nTestMul(NOF): 8*-3 = -24\nTestMul(NOF): -24*-3 = 72\nTestMul(NOF): 8*-2 = -16\nTestMul(NOF): -16*-2 = 32\nTestMul(NOF): 8*-1 = -8\nTestMul(NOF): -8*-1 = 8\nTestMul(NOF): 8*0 = 0\nTestMul(NOF): 0*-0 = 0\nTestMul(NOF): 8*1 = 8\nTestMul(NOF): 8*1 = 8\nTestMul(NOF): 8*2 = 16\nTestMul(NOF): 16*2 = 32\nTestMul(NOF): 8*3 = 24\nTestMul(NOF): 24*3 = 72\nTestMul(NOF): 9*-3 = -27\nTestMul(NOF): -27*-3 = 81\nTestMul(NOF): 9*-2 = -18\nTestMul(NOF): -18*-2 = 36\nTestMul(NOF): 9*-1 = -9\nTestMul(NOF): -9*-1 = 9\nTestMul(NOF): 9*0 = 0\nTestMul(NOF): 0*-0 = 0\nTestMul(NOF): 9*1 = 9\nTestMul(NOF): 9*1 = 9\nTestMul(NOF): 9*2 = 18\nTestMul(NOF): 18*2 = 36\nTestMul(NOF): 9*3 = 27\nTestMul(NOF): 27*3 = 81\nTestMulSmall done\nTestMul(NOF): 1*-4 = -4\nTestMul(NOF): 1*-8 = -8\nTestMul(NOF): 1*-16 = -16\nTestMul(NOF): 1*-32 = -32\nTestMul(NOF): 1*-64 = -64\nTestMul(NOF): 1*-128 = -128\nTestMul(NOF): 1*-256 = -256\nTestMul(NOF): 1*-512 = -512\nTestMul(NOF): 1*-1024 = -1024\nTestMul(NOF): 1*-2048 = -2048\nTestMul(NOF): 1*-4096 = -4096\nTestMul(NOF): 1*-8192 = -8192\nTestMul(NOF): 1*-16384 = -16384\nTestMul(NOF): 2*-4 = -8\nTestMul(NOF): 2*-8 = -16\nTestMul(NOF): 2*-16 = -32\nTestMul(NOF): 2*-32 = -64\nTestMul(NOF): 2*-64 = -128\nTestMul(NOF): 2*-128 = -256\nTestMul(NOF): 2*-256 = -512\nTestMul(NOF): 2*-512 = -1024\nTestMul(NOF): 2*-1024 = -2048\nTestMul(NOF): 2*-2048 = -4096\nTestMul(NOF): 2*-4096 = -8192\nTestMul(NOF): 2*-8192 = -16384\nTestMul(NOF): 2*-16384 = -32768\nTestMul(NOF): 3*-4 = -12\nTestMul(NOF): 3*-8 = -24\nTestMul(NOF): 3*-16 = -48\nTestMul(NOF): 3*-32 = -96\nTestMul(NOF): 3*-64 = -192\nTestMul(NOF): 3*-128 = -384\nTestMul(NOF): 3*-256 = -768\nTestMul(NOF): 3*-512 = -1536\nTestMul(NOF): 3*-1024 = -3072\nTestMul(NOF): 3*-2048 = -6144\nTestMul(NOF): 3*-4096 = -12288\nTestMul(NOF): 3*-8192 = -24576\nTestMul(NOF): 3*-16384 = -49152\nTestMul(NOF): 4*-4 = -16\nTestMul(NOF): 4*-8 = -32\nTestMul(NOF): 4*-16 = -64\nTestMul(NOF): 4*-32 = -128\nTestMul(NOF): 4*-64 = -256\nTestMul(NOF): 4*-128 = -512\nTestMul(NOF): 4*-256 = -1024\nTestMul(NOF): 4*-512 = -2048\nTestMul(NOF): 4*-1024 = -4096\nTestMul(NOF): 4*-2048 = -8192\nTestMul(NOF): 4*-4096 = -16384\nTestMul(NOF): 4*-8192 = -32768\nTestMul(NOF): 4*-16384 = -65536\nTestMul(NOF): 5*-4 = -20\nTestMul(NOF): 5*-8 = -40\nTestMul(NOF): 5*-16 = -80\nTestMul(NOF): 5*-32 = -160\nTestMul(NOF): 5*-64 = -320\nTestMul(NOF): 5*-128 = -640\nTestMul(NOF): 5*-256 = -1280\nTestMul(NOF): 5*-512 = -2560\nTestMul(NOF): 5*-1024 = -5120\nTestMul(NOF): 5*-2048 = -10240\nTestMul(NOF): 5*-4096 = -20480\nTestMul(NOF): 5*-8192 = -40960\nTestMul(NOF): 5*-16384 = -81920\nTestMul(NOF): 6*-4 = -24\nTestMul(NOF): 6*-8 = -48\nTestMul(NOF): 6*-16 = -96\nTestMul(NOF): 6*-32 = -192\nTestMul(NOF): 6*-64 = -384\nTestMul(NOF): 6*-128 = -768\nTestMul(NOF): 6*-256 = -1536\nTestMul(NOF): 6*-512 = -3072\nTestMul(NOF): 6*-1024 = -6144\nTestMul(NOF): 6*-2048 = -12288\nTestMul(NOF): 6*-4096 = -24576\nTestMul(NOF): 6*-8192 = -49152\nTestMul(NOF): 6*-16384 = -98304\nTestMul(NOF): 7*-4 = -28\nTestMul(NOF): 7*-8 = -56\nTestMul(NOF): 7*-16 = -112\nTestMul(NOF): 7*-32 = -224\nTestMul(NOF): 7*-64 = -448\nTestMul(NOF): 7*-128 = -896\nTestMul(NOF): 7*-256 = -1792\nTestMul(NOF): 7*-512 = -3584\nTestMul(NOF): 7*-1024 = -7168\nTestMul(NOF): 7*-2048 = -14336\nTestMul(NOF): 7*-4096 = -28672\nTestMul(NOF): 7*-8192 = -57344\nTestMul(NOF): 7*-16384 = -114688\nTestMul(NOF): 8*-4 = -32\nTestMul(NOF): 8*-8 = -64\nTestMul(NOF): 8*-16 = -128\nTestMul(NOF): 8*-32 = -256\nTestMul(NOF): 8*-64 = -512\nTestMul(NOF): 8*-128 = -1024\nTestMul(NOF): 8*-256 = -2048\nTestMul(NOF): 8*-512 = -4096\nTestMul(NOF): 8*-1024 = -8192\nTestMul(NOF): 8*-2048 = -16384\nTestMul(NOF): 8*-4096 = -32768\nTestMul(NOF): 8*-8192 = -65536\nTestMul(NOF): 8*-16384 = -131072\nTestMul(NOF): 9*-4 = -36\nTestMul(NOF): 9*-8 = -72\nTestMul(NOF): 9*-16 = -144\nTestMul(NOF): 9*-32 = -288\nTestMul(NOF): 9*-64 = -576\nTestMul(NOF): 9*-128 = -1152\nTestMul(NOF): 9*-256 = -2304\nTestMul(NOF): 9*-512 = -4608\nTestMul(NOF): 9*-1024 = -9216\nTestMul(NOF): 9*-2048 = -18432\nTestMul(NOF): 9*-4096 = -36864\nTestMul(NOF): 9*-8192 = -73728\nTestMul(NOF): 9*-16384 = -147456\nTestMul(NOF): 1*4 = 4\nTestMul(NOF): 1*8 = 8\nTestMul(NOF): 1*16 = 16\nTestMul(NOF): 1*32 = 32\nTestMul(NOF): 1*64 = 64\nTestMul(NOF): 1*128 = 128\nTestMul(NOF): 1*256 = 256\nTestMul(NOF): 1*512 = 512\nTestMul(NOF): 1*1024 = 1024\nTestMul(NOF): 1*2048 = 2048\nTestMul(NOF): 1*4096 = 4096\nTestMul(NOF): 1*8192 = 8192\nTestMul(NOF): 1*16384 = 16384\nTestMul(NOF): 2*4 = 8\nTestMul(NOF): 2*8 = 16\nTestMul(NOF): 2*16 = 32\nTestMul(NOF): 2*32 = 64\nTestMul(NOF): 2*64 = 128\nTestMul(NOF): 2*128 = 256\nTestMul(NOF): 2*256 = 512\nTestMul(NOF): 2*512 = 1024\nTestMul(NOF): 2*1024 = 2048\nTestMul(NOF): 2*2048 = 4096\nTestMul(NOF): 2*4096 = 8192\nTestMul(NOF): 2*8192 = 16384\nTestMul(NOF): 2*16384 = 32768\nTestMul(NOF): 3*4 = 12\nTestMul(NOF): 3*8 = 24\nTestMul(NOF): 3*16 = 48\nTestMul(NOF): 3*32 = 96\nTestMul(NOF): 3*64 = 192\nTestMul(NOF): 3*128 = 384\nTestMul(NOF): 3*256 = 768\nTestMul(NOF): 3*512 = 1536\nTestMul(NOF): 3*1024 = 3072\nTestMul(NOF): 3*2048 = 6144\nTestMul(NOF): 3*4096 = 12288\nTestMul(NOF): 3*8192 = 24576\nTestMul(NOF): 3*16384 = 49152\nTestMul(NOF): 4*4 = 16\nTestMul(NOF): 4*8 = 32\nTestMul(NOF): 4*16 = 64\nTestMul(NOF): 4*32 = 128\nTestMul(NOF): 4*64 = 256\nTestMul(NOF): 4*128 = 512\nTestMul(NOF): 4*256 = 1024\nTestMul(NOF): 4*512 = 2048\nTestMul(NOF): 4*1024 = 4096\nTestMul(NOF): 4*2048 = 8192\nTestMul(NOF): 4*4096 = 16384\nTestMul(NOF): 4*8192 = 32768\nTestMul(NOF): 4*16384 = 65536\nTestMul(NOF): 5*4 = 20\nTestMul(NOF): 5*8 = 40\nTestMul(NOF): 5*16 = 80\nTestMul(NOF): 5*32 = 160\nTestMul(NOF): 5*64 = 320\nTestMul(NOF): 5*128 = 640\nTestMul(NOF): 5*256 = 1280\nTestMul(NOF): 5*512 = 2560\nTestMul(NOF): 5*1024 = 5120\nTestMul(NOF): 5*2048 = 10240\nTestMul(NOF): 5*4096 = 20480\nTestMul(NOF): 5*8192 = 40960\nTestMul(NOF): 5*16384 = 81920\nTestMul(NOF): 6*4 = 24\nTestMul(NOF): 6*8 = 48\nTestMul(NOF): 6*16 = 96\nTestMul(NOF): 6*32 = 192\nTestMul(NOF): 6*64 = 384\nTestMul(NOF): 6*128 = 768\nTestMul(NOF): 6*256 = 1536\nTestMul(NOF): 6*512 = 3072\nTestMul(NOF): 6*1024 = 6144\nTestMul(NOF): 6*2048 = 12288\nTestMul(NOF): 6*4096 = 24576\nTestMul(NOF): 6*8192 = 49152\nTestMul(NOF): 6*16384 = 98304\nTestMul(NOF): 7*4 = 28\nTestMul(NOF): 7*8 = 56\nTestMul(NOF): 7*16 = 112\nTestMul(NOF): 7*32 = 224\nTestMul(NOF): 7*64 = 448\nTestMul(NOF): 7*128 = 896\nTestMul(NOF): 7*256 = 1792\nTestMul(NOF): 7*512 = 3584\nTestMul(NOF): 7*1024 = 7168\nTestMul(NOF): 7*2048 = 14336\nTestMul(NOF): 7*4096 = 28672\nTestMul(NOF): 7*8192 = 57344\nTestMul(NOF): 7*16384 = 114688\nTestMul(NOF): 8*4 = 32\nTestMul(NOF): 8*8 = 64\nTestMul(NOF): 8*16 = 128\nTestMul(NOF): 8*32 = 256\nTestMul(NOF): 8*64 = 512\nTestMul(NOF): 8*128 = 1024\nTestMul(NOF): 8*256 = 2048\nTestMul(NOF): 8*512 = 4096\nTestMul(NOF): 8*1024 = 8192\nTestMul(NOF): 8*2048 = 16384\nTestMul(NOF): 8*4096 = 32768\nTestMul(NOF): 8*8192 = 65536\nTestMul(NOF): 8*16384 = 131072\nTestMul(NOF): 9*4 = 36\nTestMul(NOF): 9*8 = 72\nTestMul(NOF): 9*16 = 144\nTestMul(NOF): 9*32 = 288\nTestMul(NOF): 9*64 = 576\nTestMul(NOF): 9*128 = 1152\nTestMul(NOF): 9*256 = 2304\nTestMul(NOF): 9*512 = 4608\nTestMul(NOF): 9*1024 = 9216\nTestMul(NOF): 9*2048 = 18432\nTestMul(NOF): 9*4096 = 36864\nTestMul(NOF): 9*8192 = 73728\nTestMul(NOF): 9*16384 = 147456\nTestMul(NOF): 1*5 = 5\nTestMul(NOF): 1*9 = 9\nTestMul(NOF): 1*17 = 17\nTestMul(NOF): 1*33 = 33\nTestMul(NOF): 1*65 = 65\nTestMul(NOF): 1*129 = 129\nTestMul(NOF): 1*257 = 257\nTestMul(NOF): 1*513 = 513\nTestMul(NOF): 1*1025 = 1025\nTestMul(NOF): 1*2049 = 2049\nTestMul(NOF): 1*4097 = 4097\nTestMul(NOF): 1*8193 = 8193\nTestMul(NOF): 1*16385 = 16385\nTestMul(NOF): 2*5 = 10\nTestMul(NOF): 2*9 = 18\nTestMul(NOF): 2*17 = 34\nTestMul(NOF): 2*33 = 66\nTestMul(NOF): 2*65 = 130\nTestMul(NOF): 2*129 = 258\nTestMul(NOF): 2*257 = 514\nTestMul(NOF): 2*513 = 1026\nTestMul(NOF): 2*1025 = 2050\nTestMul(NOF): 2*2049 = 4098\nTestMul(NOF): 2*4097 = 8194\nTestMul(NOF): 2*8193 = 16386\nTestMul(NOF): 2*16385 = 32770\nTestMul(NOF): 3*5 = 15\nTestMul(NOF): 3*9 = 27\nTestMul(NOF): 3*17 = 51\nTestMul(NOF): 3*33 = 99\nTestMul(NOF): 3*65 = 195\nTestMul(NOF): 3*129 = 387\nTestMul(NOF): 3*257 = 771\nTestMul(NOF): 3*513 = 1539\nTestMul(NOF): 3*1025 = 3075\nTestMul(NOF): 3*2049 = 6147\nTestMul(NOF): 3*4097 = 12291\nTestMul(NOF): 3*8193 = 24579\nTestMul(NOF): 3*16385 = 49155\nTestMul(NOF): 4*5 = 20\nTestMul(NOF): 4*9 = 36\nTestMul(NOF): 4*17 = 68\nTestMul(NOF): 4*33 = 132\nTestMul(NOF): 4*65 = 260\nTestMul(NOF): 4*129 = 516\nTestMul(NOF): 4*257 = 1028\nTestMul(NOF): 4*513 = 2052\nTestMul(NOF): 4*1025 = 4100\nTestMul(NOF): 4*2049 = 8196\nTestMul(NOF): 4*4097 = 16388\nTestMul(NOF): 4*8193 = 32772\nTestMul(NOF): 4*16385 = 65540\nTestMul(NOF): 5*5 = 25\nTestMul(NOF): 5*9 = 45\nTestMul(NOF): 5*17 = 85\nTestMul(NOF): 5*33 = 165\nTestMul(NOF): 5*65 = 325\nTestMul(NOF): 5*129 = 645\nTestMul(NOF): 5*257 = 1285\nTestMul(NOF): 5*513 = 2565\nTestMul(NOF): 5*1025 = 5125\nTestMul(NOF): 5*2049 = 10245\nTestMul(NOF): 5*4097 = 20485\nTestMul(NOF): 5*8193 = 40965\nTestMul(NOF): 5*16385 = 81925\nTestMul(NOF): 6*5 = 30\nTestMul(NOF): 6*9 = 54\nTestMul(NOF): 6*17 = 102\nTestMul(NOF): 6*33 = 198\nTestMul(NOF): 6*65 = 390\nTestMul(NOF): 6*129 = 774\nTestMul(NOF): 6*257 = 1542\nTestMul(NOF): 6*513 = 3078\nTestMul(NOF): 6*1025 = 6150\nTestMul(NOF): 6*2049 = 12294\nTestMul(NOF): 6*4097 = 24582\nTestMul(NOF): 6*8193 = 49158\nTestMul(NOF): 6*16385 = 98310\nTestMul(NOF): 7*5 = 35\nTestMul(NOF): 7*9 = 63\nTestMul(NOF): 7*17 = 119\nTestMul(NOF): 7*33 = 231\nTestMul(NOF): 7*65 = 455\nTestMul(NOF): 7*129 = 903\nTestMul(NOF): 7*257 = 1799\nTestMul(NOF): 7*513 = 3591\nTestMul(NOF): 7*1025 = 7175\nTestMul(NOF): 7*2049 = 14343\nTestMul(NOF): 7*4097 = 28679\nTestMul(NOF): 7*8193 = 57351\nTestMul(NOF): 7*16385 = 114695\nTestMul(NOF): 8*5 = 40\nTestMul(NOF): 8*9 = 72\nTestMul(NOF): 8*17 = 136\nTestMul(NOF): 8*33 = 264\nTestMul(NOF): 8*65 = 520\nTestMul(NOF): 8*129 = 1032\nTestMul(NOF): 8*257 = 2056\nTestMul(NOF): 8*513 = 4104\nTestMul(NOF): 8*1025 = 8200\nTestMul(NOF): 8*2049 = 16392\nTestMul(NOF): 8*4097 = 32776\nTestMul(NOF): 8*8193 = 65544\nTestMul(NOF): 8*16385 = 131080\nTestMul(NOF): 9*5 = 45\nTestMul(NOF): 9*9 = 81\nTestMul(NOF): 9*17 = 153\nTestMul(NOF): 9*33 = 297\nTestMul(NOF): 9*65 = 585\nTestMul(NOF): 9*129 = 1161\nTestMul(NOF): 9*257 = 2313\nTestMul(NOF): 9*513 = 4617\nTestMul(NOF): 9*1025 = 9225\nTestMul(NOF): 9*2049 = 18441\nTestMul(NOF): 9*4097 = 36873\nTestMul(NOF): 9*8193 = 73737\nTestMul(NOF): 9*16385 = 147465\nTestMul(NOF): 1*3 = 3\nTestMul(NOF): 1*7 = 7\nTestMul(NOF): 1*15 = 15\nTestMul(NOF): 1*31 = 31\nTestMul(NOF): 1*63 = 63\nTestMul(NOF): 1*127 = 127\nTestMul(NOF): 1*255 = 255\nTestMul(NOF): 1*511 = 511\nTestMul(NOF): 1*1023 = 1023\nTestMul(NOF): 1*2047 = 2047\nTestMul(NOF): 1*4095 = 4095\nTestMul(NOF): 1*8191 = 8191\nTestMul(NOF): 1*16383 = 16383\nTestMul(NOF): 2*3 = 6\nTestMul(NOF): 2*7 = 14\nTestMul(NOF): 2*15 = 30\nTestMul(NOF): 2*31 = 62\nTestMul(NOF): 2*63 = 126\nTestMul(NOF): 2*127 = 254\nTestMul(NOF): 2*255 = 510\nTestMul(NOF): 2*511 = 1022\nTestMul(NOF): 2*1023 = 2046\nTestMul(NOF): 2*2047 = 4094\nTestMul(NOF): 2*4095 = 8190\nTestMul(NOF): 2*8191 = 16382\nTestMul(NOF): 2*16383 = 32766\nTestMul(NOF): 3*3 = 9\nTestMul(NOF): 3*7 = 21\nTestMul(NOF): 3*15 = 45\nTestMul(NOF): 3*31 = 93\nTestMul(NOF): 3*63 = 189\nTestMul(NOF): 3*127 = 381\nTestMul(NOF): 3*255 = 765\nTestMul(NOF): 3*511 = 1533\nTestMul(NOF): 3*1023 = 3069\nTestMul(NOF): 3*2047 = 6141\nTestMul(NOF): 3*4095 = 12285\nTestMul(NOF): 3*8191 = 24573\nTestMul(NOF): 3*16383 = 49149\nTestMul(NOF): 4*3 = 12\nTestMul(NOF): 4*7 = 28\nTestMul(NOF): 4*15 = 60\nTestMul(NOF): 4*31 = 124\nTestMul(NOF): 4*63 = 252\nTestMul(NOF): 4*127 = 508\nTestMul(NOF): 4*255 = 1020\nTestMul(NOF): 4*511 = 2044\nTestMul(NOF): 4*1023 = 4092\nTestMul(NOF): 4*2047 = 8188\nTestMul(NOF): 4*4095 = 16380\nTestMul(NOF): 4*8191 = 32764\nTestMul(NOF): 4*16383 = 65532\nTestMul(NOF): 5*3 = 15\nTestMul(NOF): 5*7 = 35\nTestMul(NOF): 5*15 = 75\nTestMul(NOF): 5*31 = 155\nTestMul(NOF): 5*63 = 315\nTestMul(NOF): 5*127 = 635\nTestMul(NOF): 5*255 = 1275\nTestMul(NOF): 5*511 = 2555\nTestMul(NOF): 5*1023 = 5115\nTestMul(NOF): 5*2047 = 10235\nTestMul(NOF): 5*4095 = 20475\nTestMul(NOF): 5*8191 = 40955\nTestMul(NOF): 5*16383 = 81915\nTestMul(NOF): 6*3 = 18\nTestMul(NOF): 6*7 = 42\nTestMul(NOF): 6*15 = 90\nTestMul(NOF): 6*31 = 186\nTestMul(NOF): 6*63 = 378\nTestMul(NOF): 6*127 = 762\nTestMul(NOF): 6*255 = 1530\nTestMul(NOF): 6*511 = 3066\nTestMul(NOF): 6*1023 = 6138\nTestMul(NOF): 6*2047 = 12282\nTestMul(NOF): 6*4095 = 24570\nTestMul(NOF): 6*8191 = 49146\nTestMul(NOF): 6*16383 = 98298\nTestMul(NOF): 7*3 = 21\nTestMul(NOF): 7*7 = 49\nTestMul(NOF): 7*15 = 105\nTestMul(NOF): 7*31 = 217\nTestMul(NOF): 7*63 = 441\nTestMul(NOF): 7*127 = 889\nTestMul(NOF): 7*255 = 1785\nTestMul(NOF): 7*511 = 3577\nTestMul(NOF): 7*1023 = 7161\nTestMul(NOF): 7*2047 = 14329\nTestMul(NOF): 7*4095 = 28665\nTestMul(NOF): 7*8191 = 57337\nTestMul(NOF): 7*16383 = 114681\nTestMul(NOF): 8*3 = 24\nTestMul(NOF): 8*7 = 56\nTestMul(NOF): 8*15 = 120\nTestMul(NOF): 8*31 = 248\nTestMul(NOF): 8*63 = 504\nTestMul(NOF): 8*127 = 1016\nTestMul(NOF): 8*255 = 2040\nTestMul(NOF): 8*511 = 4088\nTestMul(NOF): 8*1023 = 8184\nTestMul(NOF): 8*2047 = 16376\nTestMul(NOF): 8*4095 = 32760\nTestMul(NOF): 8*8191 = 65528\nTestMul(NOF): 8*16383 = 131064\nTestMul(NOF): 9*3 = 27\nTestMul(NOF): 9*7 = 63\nTestMul(NOF): 9*15 = 135\nTestMul(NOF): 9*31 = 279\nTestMul(NOF): 9*63 = 567\nTestMul(NOF): 9*127 = 1143\nTestMul(NOF): 9*255 = 2295\nTestMul(NOF): 9*511 = 4599\nTestMul(NOF): 9*1023 = 9207\nTestMul(NOF): 9*2047 = 18423\nTestMul(NOF): 9*4095 = 36855\nTestMul(NOF): 9*8191 = 73719\nTestMul(NOF): 9*16383 = 147447\nTestMul(NOF): 1*-4 = -4\nTestMul(NOF): 1*-8 = -8\nTestMul(NOF): 1*-16 = -16\nTestMul(NOF): 1*-32 = -32\nTestMul(NOF): 1*-64 = -64\nTestMul(NOF): 1*-128 = -128\nTestMul(NOF): 1*-256 = -256\nTestMul(NOF): 1*-512 = -512\nTestMul(NOF): 1*-1024 = -1024\nTestMul(NOF): 1*-2048 = -2048\nTestMul(NOF): 1*-4096 = -4096\nTestMul(NOF): 1*-8192 = -8192\nTestMul(NOF): 1*-16384 = -16384\nTestMul(NOF): 2*-4 = -8\nTestMul(NOF): 2*-8 = -16\nTestMul(NOF): 2*-16 = -32\nTestMul(NOF): 2*-32 = -64\nTestMul(NOF): 2*-64 = -128\nTestMul(NOF): 2*-128 = -256\nTestMul(NOF): 2*-256 = -512\nTestMul(NOF): 2*-512 = -1024\nTestMul(NOF): 2*-1024 = -2048\nTestMul(NOF): 2*-2048 = -4096\nTestMul(NOF): 2*-4096 = -8192\nTestMul(NOF): 2*-8192 = -16384\nTestMul(NOF): 2*-16384 = -32768\nTestMul(NOF): 3*-4 = -12\nTestMul(NOF): 3*-8 = -24\nTestMul(NOF): 3*-16 = -48\nTestMul(NOF): 3*-32 = -96\nTestMul(NOF): 3*-64 = -192\nTestMul(NOF): 3*-128 = -384\nTestMul(NOF): 3*-256 = -768\nTestMul(NOF): 3*-512 = -1536\nTestMul(NOF): 3*-1024 = -3072\nTestMul(NOF): 3*-2048 = -6144\nTestMul(NOF): 3*-4096 = -12288\nTestMul(NOF): 3*-8192 = -24576\nTestMul(NOF): 3*-16384 = -49152\nTestMul(NOF): 4*-4 = -16\nTestMul(NOF): 4*-8 = -32\nTestMul(NOF): 4*-16 = -64\nTestMul(NOF): 4*-32 = -128\nTestMul(NOF): 4*-64 = -256\nTestMul(NOF): 4*-128 = -512\nTestMul(NOF): 4*-256 = -1024\nTestMul(NOF): 4*-512 = -2048\nTestMul(NOF): 4*-1024 = -4096\nTestMul(NOF): 4*-2048 = -8192\nTestMul(NOF): 4*-4096 = -16384\nTestMul(NOF): 4*-8192 = -32768\nTestMul(NOF): 4*-16384 = -65536\nTestMul(NOF): 5*-4 = -20\nTestMul(NOF): 5*-8 = -40\nTestMul(NOF): 5*-16 = -80\nTestMul(NOF): 5*-32 = -160\nTestMul(NOF): 5*-64 = -320\nTestMul(NOF): 5*-128 = -640\nTestMul(NOF): 5*-256 = -1280\nTestMul(NOF): 5*-512 = -2560\nTestMul(NOF): 5*-1024 = -5120\nTestMul(NOF): 5*-2048 = -10240\nTestMul(NOF): 5*-4096 = -20480\nTestMul(NOF): 5*-8192 = -40960\nTestMul(NOF): 5*-16384 = -81920\nTestMul(NOF): 6*-4 = -24\nTestMul(NOF): 6*-8 = -48\nTestMul(NOF): 6*-16 = -96\nTestMul(NOF): 6*-32 = -192\nTestMul(NOF): 6*-64 = -384\nTestMul(NOF): 6*-128 = -768\nTestMul(NOF): 6*-256 = -1536\nTestMul(NOF): 6*-512 = -3072\nTestMul(NOF): 6*-1024 = -6144\nTestMul(NOF): 6*-2048 = -12288\nTestMul(NOF): 6*-4096 = -24576\nTestMul(NOF): 6*-8192 = -49152\nTestMul(NOF): 6*-16384 = -98304\nTestMul(NOF): 7*-4 = -28\nTestMul(NOF): 7*-8 = -56\nTestMul(NOF): 7*-16 = -112\nTestMul(NOF): 7*-32 = -224\nTestMul(NOF): 7*-64 = -448\nTestMul(NOF): 7*-128 = -896\nTestMul(NOF): 7*-256 = -1792\nTestMul(NOF): 7*-512 = -3584\nTestMul(NOF): 7*-1024 = -7168\nTestMul(NOF): 7*-2048 = -14336\nTestMul(NOF): 7*-4096 = -28672\nTestMul(NOF): 7*-8192 = -57344\nTestMul(NOF): 7*-16384 = -114688\nTestMul(NOF): 8*-4 = -32\nTestMul(NOF): 8*-8 = -64\nTestMul(NOF): 8*-16 = -128\nTestMul(NOF): 8*-32 = -256\nTestMul(NOF): 8*-64 = -512\nTestMul(NOF): 8*-128 = -1024\nTestMul(NOF): 8*-256 = -2048\nTestMul(NOF): 8*-512 = -4096\nTestMul(NOF): 8*-1024 = -8192\nTestMul(NOF): 8*-2048 = -16384\nTestMul(NOF): 8*-4096 = -32768\nTestMul(NOF): 8*-8192 = -65536\nTestMul(NOF): 8*-16384 = -131072\nTestMul(NOF): 9*-4 = -36\nTestMul(NOF): 9*-8 = -72\nTestMul(NOF): 9*-16 = -144\nTestMul(NOF): 9*-32 = -288\nTestMul(NOF): 9*-64 = -576\nTestMul(NOF): 9*-128 = -1152\nTestMul(NOF): 9*-256 = -2304\nTestMul(NOF): 9*-512 = -4608\nTestMul(NOF): 9*-1024 = -9216\nTestMul(NOF): 9*-2048 = -18432\nTestMul(NOF): 9*-4096 = -36864\nTestMul(NOF): 9*-8192 = -73728\nTestMul(NOF): 9*-16384 = -147456\nTestMul(NOF): 1*4 = 4\nTestMul(NOF): 1*8 = 8\nTestMul(NOF): 1*16 = 16\nTestMul(NOF): 1*32 = 32\nTestMul(NOF): 1*64 = 64\nTestMul(NOF): 1*128 = 128\nTestMul(NOF): 1*256 = 256\nTestMul(NOF): 1*512 = 512\nTestMul(NOF): 1*1024 = 1024\nTestMul(NOF): 1*2048 = 2048\nTestMul(NOF): 1*4096 = 4096\nTestMul(NOF): 1*8192 = 8192\nTestMul(NOF): 1*16384 = 16384\nTestMul(NOF): 2*4 = 8\nTestMul(NOF): 2*8 = 16\nTestMul(NOF): 2*16 = 32\nTestMul(NOF): 2*32 = 64\nTestMul(NOF): 2*64 = 128\nTestMul(NOF): 2*128 = 256\nTestMul(NOF): 2*256 = 512\nTestMul(NOF): 2*512 = 1024\nTestMul(NOF): 2*1024 = 2048\nTestMul(NOF): 2*2048 = 4096\nTestMul(NOF): 2*4096 = 8192\nTestMul(NOF): 2*8192 = 16384\nTestMul(NOF): 2*16384 = 32768\nTestMul(NOF): 3*4 = 12\nTestMul(NOF): 3*8 = 24\nTestMul(NOF): 3*16 = 48\nTestMul(NOF): 3*32 = 96\nTestMul(NOF): 3*64 = 192\nTestMul(NOF): 3*128 = 384\nTestMul(NOF): 3*256 = 768\nTestMul(NOF): 3*512 = 1536\nTestMul(NOF): 3*1024 = 3072\nTestMul(NOF): 3*2048 = 6144\nTestMul(NOF): 3*4096 = 12288\nTestMul(NOF): 3*8192 = 24576\nTestMul(NOF): 3*16384 = 49152\nTestMul(NOF): 4*4 = 16\nTestMul(NOF): 4*8 = 32\nTestMul(NOF): 4*16 = 64\nTestMul(NOF): 4*32 = 128\nTestMul(NOF): 4*64 = 256\nTestMul(NOF): 4*128 = 512\nTestMul(NOF): 4*256 = 1024\nTestMul(NOF): 4*512 = 2048\nTestMul(NOF): 4*1024 = 4096\nTestMul(NOF): 4*2048 = 8192\nTestMul(NOF): 4*4096 = 16384\nTestMul(NOF): 4*8192 = 32768\nTestMul(NOF): 4*16384 = 65536\nTestMul(NOF): 5*4 = 20\nTestMul(NOF): 5*8 = 40\nTestMul(NOF): 5*16 = 80\nTestMul(NOF): 5*32 = 160\nTestMul(NOF): 5*64 = 320\nTestMul(NOF): 5*128 = 640\nTestMul(NOF): 5*256 = 1280\nTestMul(NOF): 5*512 = 2560\nTestMul(NOF): 5*1024 = 5120\nTestMul(NOF): 5*2048 = 10240\nTestMul(NOF): 5*4096 = 20480\nTestMul(NOF): 5*8192 = 40960\nTestMul(NOF): 5*16384 = 81920\nTestMul(NOF): 6*4 = 24\nTestMul(NOF): 6*8 = 48\nTestMul(NOF): 6*16 = 96\nTestMul(NOF): 6*32 = 192\nTestMul(NOF): 6*64 = 384\nTestMul(NOF): 6*128 = 768\nTestMul(NOF): 6*256 = 1536\nTestMul(NOF): 6*512 = 3072\nTestMul(NOF): 6*1024 = 6144\nTestMul(NOF): 6*2048 = 12288\nTestMul(NOF): 6*4096 = 24576\nTestMul(NOF): 6*8192 = 49152\nTestMul(NOF): 6*16384 = 98304\nTestMul(NOF): 7*4 = 28\nTestMul(NOF): 7*8 = 56\nTestMul(NOF): 7*16 = 112\nTestMul(NOF): 7*32 = 224\nTestMul(NOF): 7*64 = 448\nTestMul(NOF): 7*128 = 896\nTestMul(NOF): 7*256 = 1792\nTestMul(NOF): 7*512 = 3584\nTestMul(NOF): 7*1024 = 7168\nTestMul(NOF): 7*2048 = 14336\nTestMul(NOF): 7*4096 = 28672\nTestMul(NOF): 7*8192 = 57344\nTestMul(NOF): 7*16384 = 114688\nTestMul(NOF): 8*4 = 32\nTestMul(NOF): 8*8 = 64\nTestMul(NOF): 8*16 = 128\nTestMul(NOF): 8*32 = 256\nTestMul(NOF): 8*64 = 512\nTestMul(NOF): 8*128 = 1024\nTestMul(NOF): 8*256 = 2048\nTestMul(NOF): 8*512 = 4096\nTestMul(NOF): 8*1024 = 8192\nTestMul(NOF): 8*2048 = 16384\nTestMul(NOF): 8*4096 = 32768\nTestMul(NOF): 8*8192 = 65536\nTestMul(NOF): 8*16384 = 131072\nTestMul(NOF): 9*4 = 36\nTestMul(NOF): 9*8 = 72\nTestMul(NOF): 9*16 = 144\nTestMul(NOF): 9*32 = 288\nTestMul(NOF): 9*64 = 576\nTestMul(NOF): 9*128 = 1152\nTestMul(NOF): 9*256 = 2304\nTestMul(NOF): 9*512 = 4608\nTestMul(NOF): 9*1024 = 9216\nTestMul(NOF): 9*2048 = 18432\nTestMul(NOF): 9*4096 = 36864\nTestMul(NOF): 9*8192 = 73728\nTestMul(NOF): 9*16384 = 147456\nTestMul(NOF): 1*5 = 5\nTestMul(NOF): 1*9 = 9\nTestMul(NOF): 1*17 = 17\nTestMul(NOF): 1*33 = 33\nTestMul(NOF): 1*65 = 65\nTestMul(NOF): 1*129 = 129\nTestMul(NOF): 1*257 = 257\nTestMul(NOF): 1*513 = 513\nTestMul(NOF): 1*1025 = 1025\nTestMul(NOF): 1*2049 = 2049\nTestMul(NOF): 1*4097 = 4097\nTestMul(NOF): 1*8193 = 8193\nTestMul(NOF): 1*16385 = 16385\nTestMul(NOF): 2*5 = 10\nTestMul(NOF): 2*9 = 18\nTestMul(NOF): 2*17 = 34\nTestMul(NOF): 2*33 = 66\nTestMul(NOF): 2*65 = 130\nTestMul(NOF): 2*129 = 258\nTestMul(NOF): 2*257 = 514\nTestMul(NOF): 2*513 = 1026\nTestMul(NOF): 2*1025 = 2050\nTestMul(NOF): 2*2049 = 4098\nTestMul(NOF): 2*4097 = 8194\nTestMul(NOF): 2*8193 = 16386\nTestMul(NOF): 2*16385 = 32770\nTestMul(NOF): 3*5 = 15\nTestMul(NOF): 3*9 = 27\nTestMul(NOF): 3*17 = 51\nTestMul(NOF): 3*33 = 99\nTestMul(NOF): 3*65 = 195\nTestMul(NOF): 3*129 = 387\nTestMul(NOF): 3*257 = 771\nTestMul(NOF): 3*513 = 1539\nTestMul(NOF): 3*1025 = 3075\nTestMul(NOF): 3*2049 = 6147\nTestMul(NOF): 3*4097 = 12291\nTestMul(NOF): 3*8193 = 24579\nTestMul(NOF): 3*16385 = 49155\nTestMul(NOF): 4*5 = 20\nTestMul(NOF): 4*9 = 36\nTestMul(NOF): 4*17 = 68\nTestMul(NOF): 4*33 = 132\nTestMul(NOF): 4*65 = 260\nTestMul(NOF): 4*129 = 516\nTestMul(NOF): 4*257 = 1028\nTestMul(NOF): 4*513 = 2052\nTestMul(NOF): 4*1025 = 4100\nTestMul(NOF): 4*2049 = 8196\nTestMul(NOF): 4*4097 = 16388\nTestMul(NOF): 4*8193 = 32772\nTestMul(NOF): 4*16385 = 65540\nTestMul(NOF): 5*5 = 25\nTestMul(NOF): 5*9 = 45\nTestMul(NOF): 5*17 = 85\nTestMul(NOF): 5*33 = 165\nTestMul(NOF): 5*65 = 325\nTestMul(NOF): 5*129 = 645\nTestMul(NOF): 5*257 = 1285\nTestMul(NOF): 5*513 = 2565\nTestMul(NOF): 5*1025 = 5125\nTestMul(NOF): 5*2049 = 10245\nTestMul(NOF): 5*4097 = 20485\nTestMul(NOF): 5*8193 = 40965\nTestMul(NOF): 5*16385 = 81925\nTestMul(NOF): 6*5 = 30\nTestMul(NOF): 6*9 = 54\nTestMul(NOF): 6*17 = 102\nTestMul(NOF): 6*33 = 198\nTestMul(NOF): 6*65 = 390\nTestMul(NOF): 6*129 = 774\nTestMul(NOF): 6*257 = 1542\nTestMul(NOF): 6*513 = 3078\nTestMul(NOF): 6*1025 = 6150\nTestMul(NOF): 6*2049 = 12294\nTestMul(NOF): 6*4097 = 24582\nTestMul(NOF): 6*8193 = 49158\nTestMul(NOF): 6*16385 = 98310\nTestMul(NOF): 7*5 = 35\nTestMul(NOF): 7*9 = 63\nTestMul(NOF): 7*17 = 119\nTestMul(NOF): 7*33 = 231\nTestMul(NOF): 7*65 = 455\nTestMul(NOF): 7*129 = 903\nTestMul(NOF): 7*257 = 1799\nTestMul(NOF): 7*513 = 3591\nTestMul(NOF): 7*1025 = 7175\nTestMul(NOF): 7*2049 = 14343\nTestMul(NOF): 7*4097 = 28679\nTestMul(NOF): 7*8193 = 57351\nTestMul(NOF): 7*16385 = 114695\nTestMul(NOF): 8*5 = 40\nTestMul(NOF): 8*9 = 72\nTestMul(NOF): 8*17 = 136\nTestMul(NOF): 8*33 = 264\nTestMul(NOF): 8*65 = 520\nTestMul(NOF): 8*129 = 1032\nTestMul(NOF): 8*257 = 2056\nTestMul(NOF): 8*513 = 4104\nTestMul(NOF): 8*1025 = 8200\nTestMul(NOF): 8*2049 = 16392\nTestMul(NOF): 8*4097 = 32776\nTestMul(NOF): 8*8193 = 65544\nTestMul(NOF): 8*16385 = 131080\nTestMul(NOF): 9*5 = 45\nTestMul(NOF): 9*9 = 81\nTestMul(NOF): 9*17 = 153\nTestMul(NOF): 9*33 = 297\nTestMul(NOF): 9*65 = 585\nTestMul(NOF): 9*129 = 1161\nTestMul(NOF): 9*257 = 2313\nTestMul(NOF): 9*513 = 4617\nTestMul(NOF): 9*1025 = 9225\nTestMul(NOF): 9*2049 = 18441\nTestMul(NOF): 9*4097 = 36873\nTestMul(NOF): 9*8193 = 73737\nTestMul(NOF): 9*16385 = 147465\nTestMul(NOF): 1*3 = 3\nTestMul(NOF): 1*7 = 7\nTestMul(NOF): 1*15 = 15\nTestMul(NOF): 1*31 = 31\nTestMul(NOF): 1*63 = 63\nTestMul(NOF): 1*127 = 127\nTestMul(NOF): 1*255 = 255\nTestMul(NOF): 1*511 = 511\nTestMul(NOF): 1*1023 = 1023\nTestMul(NOF): 1*2047 = 2047\nTestMul(NOF): 1*4095 = 4095\nTestMul(NOF): 1*8191 = 8191\nTestMul(NOF): 1*16383 = 16383\nTestMul(NOF): 2*3 = 6\nTestMul(NOF): 2*7 = 14\nTestMul(NOF): 2*15 = 30\nTestMul(NOF): 2*31 = 62\nTestMul(NOF): 2*63 = 126\nTestMul(NOF): 2*127 = 254\nTestMul(NOF): 2*255 = 510\nTestMul(NOF): 2*511 = 1022\nTestMul(NOF): 2*1023 = 2046\nTestMul(NOF): 2*2047 = 4094\nTestMul(NOF): 2*4095 = 8190\nTestMul(NOF): 2*8191 = 16382\nTestMul(NOF): 2*16383 = 32766\nTestMul(NOF): 3*3 = 9\nTestMul(NOF): 3*7 = 21\nTestMul(NOF): 3*15 = 45\nTestMul(NOF): 3*31 = 93\nTestMul(NOF): 3*63 = 189\nTestMul(NOF): 3*127 = 381\nTestMul(NOF): 3*255 = 765\nTestMul(NOF): 3*511 = 1533\nTestMul(NOF): 3*1023 = 3069\nTestMul(NOF): 3*2047 = 6141\nTestMul(NOF): 3*4095 = 12285\nTestMul(NOF): 3*8191 = 24573\nTestMul(NOF): 3*16383 = 49149\nTestMul(NOF): 4*3 = 12\nTestMul(NOF): 4*7 = 28\nTestMul(NOF): 4*15 = 60\nTestMul(NOF): 4*31 = 124\nTestMul(NOF): 4*63 = 252\nTestMul(NOF): 4*127 = 508\nTestMul(NOF): 4*255 = 1020\nTestMul(NOF): 4*511 = 2044\nTestMul(NOF): 4*1023 = 4092\nTestMul(NOF): 4*2047 = 8188\nTestMul(NOF): 4*4095 = 16380\nTestMul(NOF): 4*8191 = 32764\nTestMul(NOF): 4*16383 = 65532\nTestMul(NOF): 5*3 = 15\nTestMul(NOF): 5*7 = 35\nTestMul(NOF): 5*15 = 75\nTestMul(NOF): 5*31 = 155\nTestMul(NOF): 5*63 = 315\nTestMul(NOF): 5*127 = 635\nTestMul(NOF): 5*255 = 1275\nTestMul(NOF): 5*511 = 2555\nTestMul(NOF): 5*1023 = 5115\nTestMul(NOF): 5*2047 = 10235\nTestMul(NOF): 5*4095 = 20475\nTestMul(NOF): 5*8191 = 40955\nTestMul(NOF): 5*16383 = 81915\nTestMul(NOF): 6*3 = 18\nTestMul(NOF): 6*7 = 42\nTestMul(NOF): 6*15 = 90\nTestMul(NOF): 6*31 = 186\nTestMul(NOF): 6*63 = 378\nTestMul(NOF): 6*127 = 762\nTestMul(NOF): 6*255 = 1530\nTestMul(NOF): 6*511 = 3066\nTestMul(NOF): 6*1023 = 6138\nTestMul(NOF): 6*2047 = 12282\nTestMul(NOF): 6*4095 = 24570\nTestMul(NOF): 6*8191 = 49146\nTestMul(NOF): 6*16383 = 98298\nTestMul(NOF): 7*3 = 21\nTestMul(NOF): 7*7 = 49\nTestMul(NOF): 7*15 = 105\nTestMul(NOF): 7*31 = 217\nTestMul(NOF): 7*63 = 441\nTestMul(NOF): 7*127 = 889\nTestMul(NOF): 7*255 = 1785\nTestMul(NOF): 7*511 = 3577\nTestMul(NOF): 7*1023 = 7161\nTestMul(NOF): 7*2047 = 14329\nTestMul(NOF): 7*4095 = 28665\nTestMul(NOF): 7*8191 = 57337\nTestMul(NOF): 7*16383 = 114681\nTestMul(NOF): 8*3 = 24\nTestMul(NOF): 8*7 = 56\nTestMul(NOF): 8*15 = 120\nTestMul(NOF): 8*31 = 248\nTestMul(NOF): 8*63 = 504\nTestMul(NOF): 8*127 = 1016\nTestMul(NOF): 8*255 = 2040\nTestMul(NOF): 8*511 = 4088\nTestMul(NOF): 8*1023 = 8184\nTestMul(NOF): 8*2047 = 16376\nTestMul(NOF): 8*4095 = 32760\nTestMul(NOF): 8*8191 = 65528\nTestMul(NOF): 8*16383 = 131064\nTestMul(NOF): 9*3 = 27\nTestMul(NOF): 9*7 = 63\nTestMul(NOF): 9*15 = 135\nTestMul(NOF): 9*31 = 279\nTestMul(NOF): 9*63 = 567\nTestMul(NOF): 9*127 = 1143\nTestMul(NOF): 9*255 = 2295\nTestMul(NOF): 9*511 = 4599\nTestMul(NOF): 9*1023 = 9207\nTestMul(NOF): 9*2047 = 18423\nTestMul(NOF): 9*4095 = 36855\nTestMul(NOF): 9*8191 = 73719\nTestMul(NOF): 9*16383 = 147447\nTestMulLarge done\nTestRem: 10243%4 = 3\nTestRem: 10243%8 = 3\nTestRem: 10243%16 = 3\nTestRem: 10243%32 = 3\nTestRem: 10243%64 = 3\nTestRem: 10243%128 = 3\nTestRem: 10243%256 = 3\nTestRem: 10243%512 = 3\nTestRem: 10243%1024 = 3\nTestRem: 10243%2048 = 3\nTestRem: 10243%4096 = 2051\nTestRem: 10243%8192 = 2051\nTestRem: 10243%16384 = 10243\nTestRem: -2238%4 = -2\nTestRem: -2238%8 = -6\nTestRem: -2238%16 = -14\nTestRem: -2238%32 = -30\nTestRem: -2238%64 = -62\nTestRem: -2238%128 = -62\nTestRem: -2238%256 = -190\nTestRem: -2238%512 = -190\nTestRem: -2238%1024 = -190\nTestRem: -2238%2048 = -190\nTestRem: -2238%4096 = -2238\nTestRem: -2238%8192 = -2238\nTestRem: -2238%16384 = -2238\nTestRem: 324%4 = 0\nTestRem: 324%8 = 4\nTestRem: 324%16 = 4\nTestRem: 324%32 = 4\nTestRem: 324%64 = 4\nTestRem: 324%128 = 68\nTestRem: 324%256 = 68\nTestRem: 324%512 = 324\nTestRem: 324%1024 = 324\nTestRem: 324%2048 = 324\nTestRem: 324%4096 = 324\nTestRem: 324%8192 = 324\nTestRem: 324%16384 = 324\nTestRem: -153%4 = -1\nTestRem: -153%8 = -1\nTestRem: -153%16 = -9\nTestRem: -153%32 = -25\nTestRem: -153%64 = -25\nTestRem: -153%128 = -25\nTestRem: -153%256 = -153\nTestRem: -153%512 = -153\nTestRem: -153%1024 = -153\nTestRem: -153%2048 = -153\nTestRem: -153%4096 = -153\nTestRem: -153%8192 = -153\nTestRem: -153%16384 = -153\nTestRem: 449%4 = 1\nTestRem: 449%8 = 1\nTestRem: 449%16 = 1\nTestRem: 449%32 = 1\nTestRem: 449%64 = 1\nTestRem: 449%128 = 65\nTestRem: 449%256 = 193\nTestRem: 449%512 = 449\nTestRem: 449%1024 = 449\nTestRem: 449%2048 = 449\nTestRem: 449%4096 = 449\nTestRem: 449%8192 = 449\nTestRem: 449%16384 = 449\nTestRem: -1042%4 = -2\nTestRem: -1042%8 = -2\nTestRem: -1042%16 = -2\nTestRem: -1042%32 = -18\nTestRem: -1042%64 = -18\nTestRem: -1042%128 = -18\nTestRem: -1042%256 = -18\nTestRem: -1042%512 = -18\nTestRem: -1042%1024 = -18\nTestRem: -1042%2048 = -1042\nTestRem: -1042%4096 = -1042\nTestRem: -1042%8192 = -1042\nTestRem: -1042%16384 = -1042\nTestRem: 999%4 = 3\nTestRem: 999%8 = 7\nTestRem: 999%16 = 7\nTestRem: 999%32 = 7\nTestRem: 999%64 = 39\nTestRem: 999%128 = 103\nTestRem: 999%256 = 231\nTestRem: 999%512 = 487\nTestRem: 999%1024 = 999\nTestRem: 999%2048 = 999\nTestRem: 999%4096 = 999\nTestRem: 999%8192 = 999\nTestRem: 999%16384 = 999\nTestRem: -4408%4 = 0\nTestRem: -4408%8 = 0\nTestRem: -4408%16 = -8\nTestRem: -4408%32 = -24\nTestRem: -4408%64 = -56\nTestRem: -4408%128 = -56\nTestRem: -4408%256 = -56\nTestRem: -4408%512 = -312\nTestRem: -4408%1024 = -312\nTestRem: -4408%2048 = -312\nTestRem: -4408%4096 = -312\nTestRem: -4408%8192 = -4408\nTestRem: -4408%16384 = -4408\nTestRem: 1022%4 = 2\nTestRem: 1022%8 = 6\nTestRem: 1022%16 = 14\nTestRem: 1022%32 = 30\nTestRem: 1022%64 = 62\nTestRem: 1022%128 = 126\nTestRem: 1022%256 = 254\nTestRem: 1022%512 = 510\nTestRem: 1022%1024 = 1022\nTestRem: 1022%2048 = 1022\nTestRem: 1022%4096 = 1022\nTestRem: 1022%8192 = 1022\nTestRem: 1022%16384 = 1022\nTestRem: -112%4 = 0\nTestRem: -112%8 = 0\nTestRem: -112%16 = 0\nTestRem: -112%32 = -16\nTestRem: -112%64 = -48\nTestRem: -112%128 = -112\nTestRem: -112%256 = -112\nTestRem: -112%512 = -112\nTestRem: -112%1024 = -112\nTestRem: -112%2048 = -112\nTestRem: -112%4096 = -112\nTestRem: -112%8192 = -112\nTestRem: -112%16384 = -112\nTestRem: 10243%4 = 3\nTestRem: 10243%8 = 3\nTestRem: 10243%16 = 3\nTestRem: 10243%32 = 3\nTestRem: 10243%64 = 3\nTestRem: 10243%128 = 3\nTestRem: 10243%256 = 3\nTestRem: 10243%512 = 3\nTestRem: 10243%1024 = 3\nTestRem: 10243%2048 = 3\nTestRem: 10243%4096 = 2051\nTestRem: 10243%8192 = 2051\nTestRem: 10243%16384 = 10243\nTestRem: -2238%4 = -2\nTestRem: -2238%8 = -6\nTestRem: -2238%16 = -14\nTestRem: -2238%32 = -30\nTestRem: -2238%64 = -62\nTestRem: -2238%128 = -62\nTestRem: -2238%256 = -190\nTestRem: -2238%512 = -190\nTestRem: -2238%1024 = -190\nTestRem: -2238%2048 = -190\nTestRem: -2238%4096 = -2238\nTestRem: -2238%8192 = -2238\nTestRem: -2238%16384 = -2238\nTestRem: 324%4 = 0\nTestRem: 324%8 = 4\nTestRem: 324%16 = 4\nTestRem: 324%32 = 4\nTestRem: 324%64 = 4\nTestRem: 324%128 = 68\nTestRem: 324%256 = 68\nTestRem: 324%512 = 324\nTestRem: 324%1024 = 324\nTestRem: 324%2048 = 324\nTestRem: 324%4096 = 324\nTestRem: 324%8192 = 324\nTestRem: 324%16384 = 324\nTestRem: -153%4 = -1\nTestRem: -153%8 = -1\nTestRem: -153%16 = -9\nTestRem: -153%32 = -25\nTestRem: -153%64 = -25\nTestRem: -153%128 = -25\nTestRem: -153%256 = -153\nTestRem: -153%512 = -153\nTestRem: -153%1024 = -153\nTestRem: -153%2048 = -153\nTestRem: -153%4096 = -153\nTestRem: -153%8192 = -153\nTestRem: -153%16384 = -153\nTestRem: 449%4 = 1\nTestRem: 449%8 = 1\nTestRem: 449%16 = 1\nTestRem: 449%32 = 1\nTestRem: 449%64 = 1\nTestRem: 449%128 = 65\nTestRem: 449%256 = 193\nTestRem: 449%512 = 449\nTestRem: 449%1024 = 449\nTestRem: 449%2048 = 449\nTestRem: 449%4096 = 449\nTestRem: 449%8192 = 449\nTestRem: 449%16384 = 449\nTestRem: -1042%4 = -2\nTestRem: -1042%8 = -2\nTestRem: -1042%16 = -2\nTestRem: -1042%32 = -18\nTestRem: -1042%64 = -18\nTestRem: -1042%128 = -18\nTestRem: -1042%256 = -18\nTestRem: -1042%512 = -18\nTestRem: -1042%1024 = -18\nTestRem: -1042%2048 = -1042\nTestRem: -1042%4096 = -1042\nTestRem: -1042%8192 = -1042\nTestRem: -1042%16384 = -1042\nTestRem: 999%4 = 3\nTestRem: 999%8 = 7\nTestRem: 999%16 = 7\nTestRem: 999%32 = 7\nTestRem: 999%64 = 39\nTestRem: 999%128 = 103\nTestRem: 999%256 = 231\nTestRem: 999%512 = 487\nTestRem: 999%1024 = 999\nTestRem: 999%2048 = 999\nTestRem: 999%4096 = 999\nTestRem: 999%8192 = 999\nTestRem: 999%16384 = 999\nTestRem: -4408%4 = 0\nTestRem: -4408%8 = 0\nTestRem: -4408%16 = -8\nTestRem: -4408%32 = -24\nTestRem: -4408%64 = -56\nTestRem: -4408%128 = -56\nTestRem: -4408%256 = -56\nTestRem: -4408%512 = -312\nTestRem: -4408%1024 = -312\nTestRem: -4408%2048 = -312\nTestRem: -4408%4096 = -312\nTestRem: -4408%8192 = -4408\nTestRem: -4408%16384 = -4408\nTestRem: 1022%4 = 2\nTestRem: 1022%8 = 6\nTestRem: 1022%16 = 14\nTestRem: 1022%32 = 30\nTestRem: 1022%64 = 62\nTestRem: 1022%128 = 126\nTestRem: 1022%256 = 254\nTestRem: 1022%512 = 510\nTestRem: 1022%1024 = 1022\nTestRem: 1022%2048 = 1022\nTestRem: 1022%4096 = 1022\nTestRem: 1022%8192 = 1022\nTestRem: 1022%16384 = 1022\nTestRem: -112%4 = 0\nTestRem: -112%8 = 0\nTestRem: -112%16 = 0\nTestRem: -112%32 = -16\nTestRem: -112%64 = -48\nTestRem: -112%128 = -112\nTestRem: -112%256 = -112\nTestRem: -112%512 = -112\nTestRem: -112%1024 = -112\nTestRem: -112%2048 = -112\nTestRem: -112%4096 = -112\nTestRem: -112%8192 = -112\nTestRem: -112%16384 = -112\nTestRem done\ne = 269517123\ne = -269517123\ne = 112298800\ne = -112298800\ne = 9826145\ne = -9826145\ne = 5965861\ne = -5965861\ne = 269517123\ne = -269517123\ne = 112298800\ne = -112298800\ne = 9826145\ne = -9826145\ne = 5965861\ne = -5965861\nBug 326533 Test done\n");
