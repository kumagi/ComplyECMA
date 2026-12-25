/*---
title: 200 patterns of all emoji sequences
---*/
for (var i = 0; i < 200; i++) new RegExp("[\\p{RGI_Emoji}]" + i, "v");
result = i;
