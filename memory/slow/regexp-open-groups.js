/*---
title: A pattern of 10 million open parentheses
---*/
try {
  new RegExp("(?<a>)" + "(".repeat(1e7));
  result = "none";
} catch (e) {
  result = e.name;
}
