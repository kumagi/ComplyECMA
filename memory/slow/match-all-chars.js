/*---
title: match() with 65,536 results
---*/
result = "a".repeat(65536).match(/a/g).length;
