/*---
description: chakracore Array/protoLookup_native.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

function write(args)
{
 WScript.Echo(args);
}

write("Test case 1");

for(var i =0;i<10;i++)
{
  Array.prototype[i] = 43.35 + i * 5.3;
}

var arr= [32, 4.5, 6.3];
var newarr=arr.splice(0,5)

write(arr);
write(arr.length);
write(newarr);
write(newarr.length);

for(var i =0;i<10;i++)
{
  delete Array.prototype[i];
}

write("");
write("Test case 2");

for(var i =0;i<10;i++)
{
  Array.prototype[i] = 32 + i * 5;
}

var arr= [ 43, 54, 32];
var newarr=arr.splice(0,5)
write(arr);
write(arr.length);
write(newarr);
write(newarr.length);

for(var i =0;i<10;i++)
{
  delete Array.prototype[i];
}

write("");
write("Test case 3");

for(var i =0;i<10;i++)
{
  i++;
  Array.prototype[i] = 3343.232 * i;
}

var arr= [23.5, 32.4];
var newarr=arr.splice(0,8, 5.43, 23.4)
write(arr);
write(arr.length);
write(newarr);
write(newarr.length);

for(var i =0;i<10;i++)
{
  delete Array.prototype[i];
}

write("");
write("Test case 4");
for(var k=0;k<10;k++)
{
    Array.prototype[k]= 324 * i;
}
var arr=new Array(10);
var newarr=arr.splice(3,5)
write(arr);
write(arr.length);
write(newarr);
write(newarr.length);
for(var k=0;k<10;k++)
{
    delete Array.prototype[k];
}

write("");
write("Test case 5");
for(var k=0;k<10;k++)
{
    Array.prototype[k]="P"+k;
}
var arr=new Array(10);
var newarr=arr.splice(3,5,"d1","d2","d3")
write(arr);
write(arr.length);
write(newarr);
write(newarr.length);

for(var k=0;k<10;k++)
{
    delete Array.prototype[k];
}

write("");
write("Test case 6");
for(var k=0;k<10;k++)
{
    Array.prototype[k]=k + 23.4;
}
var arr= [23.4, 34 ];
var newarr=arr.splice(6,4)

write(arr);
write(arr.length);
write(newarr);
write(newarr.length);

for(var k=0;k<10;k++)
{
    delete Array.prototype[k];
}

write("");
write("Test case 7");

Object.prototype.shift=Array.prototype.shift;
var obj =new Object();
obj.length=10;
obj[0]=101;
obj[1]="string";
obj[9]="lastelement";

var res=obj.shift()

for(var i in obj)
    write("expando:" + i +"=" +obj[i]);

delete Object.prototype.shift;

write("");
write("Test case 8");

Object.prototype[0]=32;
Array.prototype[9]= 232;
var arr =new Array(10);
arr[1]=123;

var res=arr.shift();
write(res);
write(res.length);
write(arr);
write(arr.length);

delete Object.prototype[0];
delete Array.prototype[9];

write("");
write("Test case 9");
var arr1 = new Array(2147483649);
arr1[2147483647]=100.32;
var newarr=arr1.slice(2147483640,2147483648);
write(newarr);
write(newarr.length);
write(arr1.length);

write("");
write("Test case 10");
for(var i = 0; i< 20; i = i+3)
{
  Object.prototype[i] = "O"+i;
}

for(var i = 1; i< 20; i = i+3)
{
  Array.prototype[i] = 23 * i * 0.5;
}

var arr = [];
for(var i = 1; i< 20; i = i+3)
{
  arr[i] = i + 0.5;
}

arr.shift();
write(arr);
write(arr.length);
arr.unshift(10);
write(arr);
write(arr.length);
var newarr = arr.splice(5,2,"a","b");
write(arr);
write(arr.length);
write(newarr);
write(newarr.length);
newarr = arr.splice(7,6,"a","b");
write(arr);
write(arr.length);
write(newarr);
write(newarr.length);
newarr = arr.splice(10,2,"a","b","c","e","f");
write(arr);
write(arr.length);
write(newarr);
write(newarr.length);

write("");
write("Test case 11");
Object.prototype[2] = 10;
var arr = new Array(5);
write(arr);
write(arr.length);
arr.shift();
write(arr);
write(arr.length);
arr.unshift("10","20");
arr.shift();
write(arr);
arr.shift();
write(arr);
arr.unshift(10,40);
write(arr);
arr.unshift(50);
write(arr);
arr.shift(50);
write(arr);

var arr = new Array(5);
write(arr);
write(arr.length);
arr.reverse();
write(arr);
write(arr.length);

var arr = new Array(5);
arr[2] = 2;
arr[3] = 3;
arr[4] = 4;
write(arr);
write(arr.length);
arr.reverse();
write(arr);
write(arr.length);

var a = [1, 2, 3];
var b = [];
b.length = 3;
write(a.concat(b));

;__ce.end("Test case 1\n\n0\n32,4.5,6.3\n3\n\nTest case 2\n\n0\n43,54,32\n3\n\nTest case 3\n5.43,23.4\n2\n23.5,32.4\n2\n\nTest case 4\n3240,3240,3240,3240,3240\n5\n3240,3240,3240,3240,3240\n5\n\nTest case 5\nP0,P1,P2,d1,d2,d3,P8,P9\n8\nP3,P4,P5,P6,P7\n5\n\nTest case 6\n23.4,34\n2\n\n0\n\nTest case 7\nexpando:0=string\nexpando:8=lastelement\nexpando:length=9\nexpando:shift=function shift() { [native code] }\n\nTest case 8\n32\nundefined\n123,,,,,,,,232\n9\n\nTest case 9\n,,,,,,,100.32\n8\n2147483649\n\nTest case 10\n1.5,11.5,O3,4.5,46,O6,7.5,80.5,O9,10.5,115,O12,13.5,149.5,O15,16.5,184,O18,19.5\n19\n10,1.5,11.5,O3,4.5,46,O6,7.5,80.5,O9,10.5,115,O12,13.5,149.5,O15,16.5,184,O18,19.5\n20\n10,1.5,11.5,O3,4.5,a,b,7.5,80.5,O9,10.5,115,O12,13.5,149.5,O15,16.5,184,O18,19.5\n20\n46,O6\n2\n10,1.5,11.5,O3,4.5,a,b,a,b,13.5,149.5,O15,16.5,184,O18,19.5\n16\n7.5,80.5,O9,10.5,115,O12\n6\n10,1.5,11.5,O3,4.5,a,b,a,b,13.5,a,b,c,e,f,16.5,184,O18,19.5\n19\n149.5,O15\n2\n\nTest case 11\nO0,11.5,10,O3,46\n5\n11.5,10,O3,46\n4\n20,11.5,10,O3,46\n11.5,10,O3,46\n10,40,11.5,10,O3,46\n50,10,40,11.5,10,O3,46\n10,40,11.5,10,O3,46\nO0,11.5,10,O3,46\n5\n46,O3,10,11.5,O0\n5\nO0,11.5,2,3,4\n5\n4,3,2,11.5,O0\n5\n1,2,3,O0,11.5,10\n");
