/*---
title: 500 blocks with eval inside a function of 1,000 variables
---*/
var ie = eval,
  d = [],
  b = "";
for (var i = 0; i < 1000; i++) d.push("v" + i);
for (i = 0; i < 500; i++) b += "{let x" + i + ";eval(0);}";
for (var k = 0; k < 20; k++)
  ie("(function(){/*" + k + "*/let " + d.join(",") + ";if(typeof nothing===\"string\"){" + b + "}})()");
result = k;
