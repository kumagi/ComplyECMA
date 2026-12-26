/*---
description: chakracore Regex/class-case.js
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

var a = "#$%&";
a+="0123456789";
a+="<=>?@"
a+="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
a+="[\]^_`";
a+="abcdefghijklmnopqrstuvwXYZ";
a+="{|}~";

var regexNoCase =
    [   /[K-Z]+/gi,
        /[C-\{]+/gi,
        /[L-e]+/gi,
        /[F-e]+/gi,
        /[K-_]+/gi,
        /[e-p]+/gi,
        /[r-\~]+/gi,
        /[9-Z]+/gi,
        /[9-k]+/gi,
        /[\]-k]+/gi,
        /[\{-\}]+/gi,
        /[0-z]+/gi,
        /[0-K]+/gi,
        /[5-\}]+/gi,
        /[a-zA-Z]+/gi,
        /[afkl]+/gi,
        /[a-z0-9_]+/gi,
        /[abc]+/gi,
        /[E-f]+/gi,
        /[abc]+/gi,
        /[E-fk-o]+/gi,
        /[a-dk-lx-z]+/gi,
        /[\[\]]+/gi,
        /[\[\}]+/gi,
        /[0-\}]+/gi,
        /[A-z]+/gi,
        /[@-k]+/gi,
        /[0-_]+/gi,
        /[Z-z]+/gi,
        /[A-a]+/gi,
        /[X-kK-b]+/gi

         ];

var regexCase =
    [   /[K-Z]+/g,
        /[C-\{]+/g,
        /[L-e]+/g,
        /[F-e]+/g,
        /[K-_]+/g,
        /[e-p]+/g,
        /[r-\~]+/g,
        /[9-Z]+/g,
        /[9-k]+/g,
        /[\]-k]+/g,
        /[\{-\}]+/g,
        /[0-z]+/g,
        /[0-K]+/g,
        /[5-\}]+/g,
        /[a-zA-Z]+/g,
        /[afkl]+/g,
        /[a-z0-9_]+/g,
        /[abc]+/g,
        /[E-f]+/g,
        /[abc]+/g,
        /[E-fk-o]+/g,
        /[a-dk-lx-z]+/g,
        /[\[\]]+/g,
        /[\[\}]+/g,
        /[0-\}]+/g,
        /[A-z]+/g,
        /[@-k]+/g,
        /[0-_]+/g,
        /[Z-z]+/g,
        /[A-a]+/g,
        /[X-kK-b]+/g

       ];

write("Scenario RegEx case insensitive...");

var count = 1;

for (var i in regexNoCase)
{
   write("Test case " + count + " " + regexNoCase[i] + " - exec :" + regexNoCase[i].exec(a));
   count++;
   write("Test case " + count + " " + regexNoCase[i] + " - match:" + a.match(regexNoCase[i]));
   count++;
}

write("Scenario RegEx case sensitive...");

for (var j in regexCase)
{
   write("Test case " + count + " " + regexCase[j] + " - exec :" + regexCase[j].exec(a));
   count++;
   write("Test case " + count + " " + regexCase[j] + " - match:" + a.match(regexCase[j]));
   count++;
}

;__ce.end("Scenario RegEx case insensitive...\nTest case 1 /[K-Z]+/gi - exec :KLMNOPQRSTUVWXYZ\nTest case 2 /[K-Z]+/gi - match:KLMNOPQRSTUVWXYZ,klmnopqrstuvwXYZ\nTest case 3 /[C-\\{]+/gi - exec :ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_`abcdefghijklmnopqrstuvwXYZ{\nTest case 4 /[C-\\{]+/gi - match:ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_`abcdefghijklmnopqrstuvwXYZ{\nTest case 5 /[L-e]+/gi - exec :ABCDE\nTest case 6 /[L-e]+/gi - match:ABCDE,LMNOPQRSTUVWXYZ[]^_`abcde,lmnopqrstuvwXYZ\nTest case 7 /[F-e]+/gi - exec :ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_`abcdefghijklmnopqrstuvwXYZ\nTest case 8 /[F-e]+/gi - match:ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_`abcdefghijklmnopqrstuvwXYZ\nTest case 9 /[K-_]+/gi - exec :KLMNOPQRSTUVWXYZ[]^_\nTest case 10 /[K-_]+/gi - match:KLMNOPQRSTUVWXYZ[]^_,klmnopqrstuvwXYZ\nTest case 11 /[e-p]+/gi - exec :EFGHIJKLMNOP\nTest case 12 /[e-p]+/gi - match:EFGHIJKLMNOP,efghijklmnop\nTest case 13 /[r-\\~]+/gi - exec :RSTUVWXYZ\nTest case 14 /[r-\\~]+/gi - match:RSTUVWXYZ,rstuvwXYZ{|}~\nTest case 15 /[9-Z]+/gi - exec :9<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ\nTest case 16 /[9-Z]+/gi - match:9<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ,abcdefghijklmnopqrstuvwXYZ\nTest case 17 /[9-k]+/gi - exec :9<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_`abcdefghijklmnopqrstuvwXYZ\nTest case 18 /[9-k]+/gi - match:9<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_`abcdefghijklmnopqrstuvwXYZ\nTest case 19 /[\\]-k]+/gi - exec :ABCDEFGHIJK\nTest case 20 /[\\]-k]+/gi - match:ABCDEFGHIJK,]^_`abcdefghijk\nTest case 21 /[\\{-\\}]+/gi - exec :{|}\nTest case 22 /[\\{-\\}]+/gi - match:{|}\nTest case 23 /[0-z]+/gi - exec :0123456789<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_`abcdefghijklmnopqrstuvwXYZ\nTest case 24 /[0-z]+/gi - match:0123456789<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_`abcdefghijklmnopqrstuvwXYZ\nTest case 25 /[0-K]+/gi - exec :0123456789<=>?@ABCDEFGHIJK\nTest case 26 /[0-K]+/gi - match:0123456789<=>?@ABCDEFGHIJK,abcdefghijk\nTest case 27 /[5-\\}]+/gi - exec :56789<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_`abcdefghijklmnopqrstuvwXYZ{|}\nTest case 28 /[5-\\}]+/gi - match:56789<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_`abcdefghijklmnopqrstuvwXYZ{|}\nTest case 29 /[a-zA-Z]+/gi - exec :ABCDEFGHIJKLMNOPQRSTUVWXYZ\nTest case 30 /[a-zA-Z]+/gi - match:ABCDEFGHIJKLMNOPQRSTUVWXYZ,abcdefghijklmnopqrstuvwXYZ\nTest case 31 /[afkl]+/gi - exec :A\nTest case 32 /[afkl]+/gi - match:A,F,KL,a,f,kl\nTest case 33 /[a-z0-9_]+/gi - exec :0123456789\nTest case 34 /[a-z0-9_]+/gi - match:0123456789,ABCDEFGHIJKLMNOPQRSTUVWXYZ,_,abcdefghijklmnopqrstuvwXYZ\nTest case 35 /[abc]+/gi - exec :ABC\nTest case 36 /[abc]+/gi - match:ABC,abc\nTest case 37 /[E-f]+/gi - exec :ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_`abcdefghijklmnopqrstuvwXYZ\nTest case 38 /[E-f]+/gi - match:ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_`abcdefghijklmnopqrstuvwXYZ\nTest case 39 /[abc]+/gi - exec :ABC\nTest case 40 /[abc]+/gi - match:ABC,abc\nTest case 41 /[E-fk-o]+/gi - exec :ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_`abcdefghijklmnopqrstuvwXYZ\nTest case 42 /[E-fk-o]+/gi - match:ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_`abcdefghijklmnopqrstuvwXYZ\nTest case 43 /[a-dk-lx-z]+/gi - exec :ABCD\nTest case 44 /[a-dk-lx-z]+/gi - match:ABCD,KL,XYZ,abcd,kl,XYZ\nTest case 45 /[\\[\\]]+/gi - exec :[]\nTest case 46 /[\\[\\]]+/gi - match:[]\nTest case 47 /[\\[\\}]+/gi - exec :[\nTest case 48 /[\\[\\}]+/gi - match:[,}\nTest case 49 /[0-\\}]+/gi - exec :0123456789<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_`abcdefghijklmnopqrstuvwXYZ{|}\nTest case 50 /[0-\\}]+/gi - match:0123456789<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_`abcdefghijklmnopqrstuvwXYZ{|}\nTest case 51 /[A-z]+/gi - exec :ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_`abcdefghijklmnopqrstuvwXYZ\nTest case 52 /[A-z]+/gi - match:ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_`abcdefghijklmnopqrstuvwXYZ\nTest case 53 /[@-k]+/gi - exec :@ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_`abcdefghijklmnopqrstuvwXYZ\nTest case 54 /[@-k]+/gi - match:@ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_`abcdefghijklmnopqrstuvwXYZ\nTest case 55 /[0-_]+/gi - exec :0123456789<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_\nTest case 56 /[0-_]+/gi - match:0123456789<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_,abcdefghijklmnopqrstuvwXYZ\nTest case 57 /[Z-z]+/gi - exec :ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_`abcdefghijklmnopqrstuvwXYZ\nTest case 58 /[Z-z]+/gi - match:ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_`abcdefghijklmnopqrstuvwXYZ\nTest case 59 /[A-a]+/gi - exec :ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_`abcdefghijklmnopqrstuvwXYZ\nTest case 60 /[A-a]+/gi - match:ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_`abcdefghijklmnopqrstuvwXYZ\nTest case 61 /[X-kK-b]+/gi - exec :ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_`abcdefghijklmnopqrstuvwXYZ\nTest case 62 /[X-kK-b]+/gi - match:ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_`abcdefghijklmnopqrstuvwXYZ\nScenario RegEx case sensitive...\nTest case 63 /[K-Z]+/g - exec :KLMNOPQRSTUVWXYZ\nTest case 64 /[K-Z]+/g - match:KLMNOPQRSTUVWXYZ,XYZ\nTest case 65 /[C-\\{]+/g - exec :CDEFGHIJKLMNOPQRSTUVWXYZ[]^_`abcdefghijklmnopqrstuvwXYZ{\nTest case 66 /[C-\\{]+/g - match:CDEFGHIJKLMNOPQRSTUVWXYZ[]^_`abcdefghijklmnopqrstuvwXYZ{\nTest case 67 /[L-e]+/g - exec :LMNOPQRSTUVWXYZ[]^_`abcde\nTest case 68 /[L-e]+/g - match:LMNOPQRSTUVWXYZ[]^_`abcde,XYZ\nTest case 69 /[F-e]+/g - exec :FGHIJKLMNOPQRSTUVWXYZ[]^_`abcde\nTest case 70 /[F-e]+/g - match:FGHIJKLMNOPQRSTUVWXYZ[]^_`abcde,XYZ\nTest case 71 /[K-_]+/g - exec :KLMNOPQRSTUVWXYZ[]^_\nTest case 72 /[K-_]+/g - match:KLMNOPQRSTUVWXYZ[]^_,XYZ\nTest case 73 /[e-p]+/g - exec :efghijklmnop\nTest case 74 /[e-p]+/g - match:efghijklmnop\nTest case 75 /[r-\\~]+/g - exec :rstuvw\nTest case 76 /[r-\\~]+/g - match:rstuvw,{|}~\nTest case 77 /[9-Z]+/g - exec :9<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ\nTest case 78 /[9-Z]+/g - match:9<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ,XYZ\nTest case 79 /[9-k]+/g - exec :9<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_`abcdefghijk\nTest case 80 /[9-k]+/g - match:9<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_`abcdefghijk,XYZ\nTest case 81 /[\\]-k]+/g - exec :]^_`abcdefghijk\nTest case 82 /[\\]-k]+/g - match:]^_`abcdefghijk\nTest case 83 /[\\{-\\}]+/g - exec :{|}\nTest case 84 /[\\{-\\}]+/g - match:{|}\nTest case 85 /[0-z]+/g - exec :0123456789<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_`abcdefghijklmnopqrstuvwXYZ\nTest case 86 /[0-z]+/g - match:0123456789<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_`abcdefghijklmnopqrstuvwXYZ\nTest case 87 /[0-K]+/g - exec :0123456789<=>?@ABCDEFGHIJK\nTest case 88 /[0-K]+/g - match:0123456789<=>?@ABCDEFGHIJK\nTest case 89 /[5-\\}]+/g - exec :56789<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_`abcdefghijklmnopqrstuvwXYZ{|}\nTest case 90 /[5-\\}]+/g - match:56789<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_`abcdefghijklmnopqrstuvwXYZ{|}\nTest case 91 /[a-zA-Z]+/g - exec :ABCDEFGHIJKLMNOPQRSTUVWXYZ\nTest case 92 /[a-zA-Z]+/g - match:ABCDEFGHIJKLMNOPQRSTUVWXYZ,abcdefghijklmnopqrstuvwXYZ\nTest case 93 /[afkl]+/g - exec :a\nTest case 94 /[afkl]+/g - match:a,f,kl\nTest case 95 /[a-z0-9_]+/g - exec :0123456789\nTest case 96 /[a-z0-9_]+/g - match:0123456789,_,abcdefghijklmnopqrstuvw\nTest case 97 /[abc]+/g - exec :abc\nTest case 98 /[abc]+/g - match:abc\nTest case 99 /[E-f]+/g - exec :EFGHIJKLMNOPQRSTUVWXYZ[]^_`abcdef\nTest case 100 /[E-f]+/g - match:EFGHIJKLMNOPQRSTUVWXYZ[]^_`abcdef,XYZ\nTest case 101 /[abc]+/g - exec :abc\nTest case 102 /[abc]+/g - match:abc\nTest case 103 /[E-fk-o]+/g - exec :EFGHIJKLMNOPQRSTUVWXYZ[]^_`abcdef\nTest case 104 /[E-fk-o]+/g - match:EFGHIJKLMNOPQRSTUVWXYZ[]^_`abcdef,klmno,XYZ\nTest case 105 /[a-dk-lx-z]+/g - exec :abcd\nTest case 106 /[a-dk-lx-z]+/g - match:abcd,kl\nTest case 107 /[\\[\\]]+/g - exec :[]\nTest case 108 /[\\[\\]]+/g - match:[]\nTest case 109 /[\\[\\}]+/g - exec :[\nTest case 110 /[\\[\\}]+/g - match:[,}\nTest case 111 /[0-\\}]+/g - exec :0123456789<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_`abcdefghijklmnopqrstuvwXYZ{|}\nTest case 112 /[0-\\}]+/g - match:0123456789<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_`abcdefghijklmnopqrstuvwXYZ{|}\nTest case 113 /[A-z]+/g - exec :ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_`abcdefghijklmnopqrstuvwXYZ\nTest case 114 /[A-z]+/g - match:ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_`abcdefghijklmnopqrstuvwXYZ\nTest case 115 /[@-k]+/g - exec :@ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_`abcdefghijk\nTest case 116 /[@-k]+/g - match:@ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_`abcdefghijk,XYZ\nTest case 117 /[0-_]+/g - exec :0123456789<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_\nTest case 118 /[0-_]+/g - match:0123456789<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_,XYZ\nTest case 119 /[Z-z]+/g - exec :Z[]^_`abcdefghijklmnopqrstuvw\nTest case 120 /[Z-z]+/g - match:Z[]^_`abcdefghijklmnopqrstuvw,Z\nTest case 121 /[A-a]+/g - exec :ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_`a\nTest case 122 /[A-a]+/g - match:ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_`a,XYZ\nTest case 123 /[X-kK-b]+/g - exec :KLMNOPQRSTUVWXYZ[]^_`abcdefghijk\nTest case 124 /[X-kK-b]+/g - match:KLMNOPQRSTUVWXYZ[]^_`abcdefghijk,XYZ\n");
