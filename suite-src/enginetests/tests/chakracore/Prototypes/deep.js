/*---
description: chakracore Prototypes/deep.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

// Creates a deep inheritance chain.

var n = 0;
var count = 30;

function Create(x)
{
    this[n++] = x;
    Create.prototype = this;
}

var a = new Array(count);

for(var i = 0; i < count; ++i)
{
    var x = new Create(i);
    a[i] = x;
}

for(var i = 0; i < count; ++i)
{
    WScript.Echo("starting " + i);

    // j <= i+1 because we intentionally access undefined properties
    for(var j = 0; j <= i+1; ++j)
    {
        WScript.Echo("" + a[i][j]);
    }
}

;__ce.end("starting 0\n0\nundefined\nstarting 1\n0\n1\nundefined\nstarting 2\n0\n1\n2\nundefined\nstarting 3\n0\n1\n2\n3\nundefined\nstarting 4\n0\n1\n2\n3\n4\nundefined\nstarting 5\n0\n1\n2\n3\n4\n5\nundefined\nstarting 6\n0\n1\n2\n3\n4\n5\n6\nundefined\nstarting 7\n0\n1\n2\n3\n4\n5\n6\n7\nundefined\nstarting 8\n0\n1\n2\n3\n4\n5\n6\n7\n8\nundefined\nstarting 9\n0\n1\n2\n3\n4\n5\n6\n7\n8\n9\nundefined\nstarting 10\n0\n1\n2\n3\n4\n5\n6\n7\n8\n9\n10\nundefined\nstarting 11\n0\n1\n2\n3\n4\n5\n6\n7\n8\n9\n10\n11\nundefined\nstarting 12\n0\n1\n2\n3\n4\n5\n6\n7\n8\n9\n10\n11\n12\nundefined\nstarting 13\n0\n1\n2\n3\n4\n5\n6\n7\n8\n9\n10\n11\n12\n13\nundefined\nstarting 14\n0\n1\n2\n3\n4\n5\n6\n7\n8\n9\n10\n11\n12\n13\n14\nundefined\nstarting 15\n0\n1\n2\n3\n4\n5\n6\n7\n8\n9\n10\n11\n12\n13\n14\n15\nundefined\nstarting 16\n0\n1\n2\n3\n4\n5\n6\n7\n8\n9\n10\n11\n12\n13\n14\n15\n16\nundefined\nstarting 17\n0\n1\n2\n3\n4\n5\n6\n7\n8\n9\n10\n11\n12\n13\n14\n15\n16\n17\nundefined\nstarting 18\n0\n1\n2\n3\n4\n5\n6\n7\n8\n9\n10\n11\n12\n13\n14\n15\n16\n17\n18\nundefined\nstarting 19\n0\n1\n2\n3\n4\n5\n6\n7\n8\n9\n10\n11\n12\n13\n14\n15\n16\n17\n18\n19\nundefined\nstarting 20\n0\n1\n2\n3\n4\n5\n6\n7\n8\n9\n10\n11\n12\n13\n14\n15\n16\n17\n18\n19\n20\nundefined\nstarting 21\n0\n1\n2\n3\n4\n5\n6\n7\n8\n9\n10\n11\n12\n13\n14\n15\n16\n17\n18\n19\n20\n21\nundefined\nstarting 22\n0\n1\n2\n3\n4\n5\n6\n7\n8\n9\n10\n11\n12\n13\n14\n15\n16\n17\n18\n19\n20\n21\n22\nundefined\nstarting 23\n0\n1\n2\n3\n4\n5\n6\n7\n8\n9\n10\n11\n12\n13\n14\n15\n16\n17\n18\n19\n20\n21\n22\n23\nundefined\nstarting 24\n0\n1\n2\n3\n4\n5\n6\n7\n8\n9\n10\n11\n12\n13\n14\n15\n16\n17\n18\n19\n20\n21\n22\n23\n24\nundefined\nstarting 25\n0\n1\n2\n3\n4\n5\n6\n7\n8\n9\n10\n11\n12\n13\n14\n15\n16\n17\n18\n19\n20\n21\n22\n23\n24\n25\nundefined\nstarting 26\n0\n1\n2\n3\n4\n5\n6\n7\n8\n9\n10\n11\n12\n13\n14\n15\n16\n17\n18\n19\n20\n21\n22\n23\n24\n25\n26\nundefined\nstarting 27\n0\n1\n2\n3\n4\n5\n6\n7\n8\n9\n10\n11\n12\n13\n14\n15\n16\n17\n18\n19\n20\n21\n22\n23\n24\n25\n26\n27\nundefined\nstarting 28\n0\n1\n2\n3\n4\n5\n6\n7\n8\n9\n10\n11\n12\n13\n14\n15\n16\n17\n18\n19\n20\n21\n22\n23\n24\n25\n26\n27\n28\nundefined\nstarting 29\n0\n1\n2\n3\n4\n5\n6\n7\n8\n9\n10\n11\n12\n13\n14\n15\n16\n17\n18\n19\n20\n21\n22\n23\n24\n25\n26\n27\n28\n29\nundefined\n");
