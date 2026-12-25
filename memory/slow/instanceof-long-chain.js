/*---
title: instanceof along 65,534 prototypes
---*/
function F() {}
var o = new F();
for (var i = 0; i < 65534; i++) o = Object.create(o);
var c = 0;
for (i = 0; i < 200; i++) if (o instanceof F) c++;
result = c;
