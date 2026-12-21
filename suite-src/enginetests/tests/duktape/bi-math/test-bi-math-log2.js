/*---
description: duk bi-math/test-bi-math-log2.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js, duktape-util-number.js]
flags: [noStrict]
---*/
/*
 *  Math.log2()
 */

/*@include util-number.js@*/

/*===
function true false true
1
NaN
NaN
-Infinity
-Infinity
0
Infinity
1
10
812
9965784
0
1
2
3
4
5
6
7
8
9
10
11
12
13
14
15
16
17
18
19
20
21
22
23
24
25
26
27
28
29
30
31
32
33
34
35
36
37
38
39
40
41
42
43
44
45
46
47
48
49
50
51
52
53
===*/

var pd = Object.getOwnPropertyDescriptor(Math, 'log2');
print(typeof pd.value, pd.writable, pd.enumerable, pd.configurable);
print(Math.log2.length);

printExact(Math.log2(0 / 0));
printExact(Math.log2(-1));
printExact(Math.log2(0));
printExact(Math.log2(-0));
printExact(Math.log2(1));
printExact(Math.log2(1 / 0));

printExact(Math.log2(2));
printExact(Math.log2(1024));
printExact(Math.log2(2.73121871170759e+244));
printRounded6(Math.log2(1000));

for (var n = 0; n <= 53; ++n) {
    printExact(Math.log2(2 ** n));
}


;__ce.end("function true false true\n1\nNaN\nNaN\n-Infinity\n-Infinity\n0\nInfinity\n1\n10\n812\n9965784\n0\n1\n2\n3\n4\n5\n6\n7\n8\n9\n10\n11\n12\n13\n14\n15\n16\n17\n18\n19\n20\n21\n22\n23\n24\n25\n26\n27\n28\n29\n30\n31\n32\n33\n34\n35\n36\n37\n38\n39\n40\n41\n42\n43\n44\n45\n46\n47\n48\n49\n50\n51\n52\n53\n");
