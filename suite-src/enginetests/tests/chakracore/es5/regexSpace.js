/*---
description: chakracore es5/regexSpace.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

 (function() {
              spc    = /^\s$/,
              range  = 0xFFFF;

          var fillZero = (function() {
              var tmp = [];
              return function(num, n) {
                  var nnum;
                  num += "";
                  if (num.length < n) {
                      if (!tmp[n]) {
                          z = tmp[n] = new Array(n).join('0');
                      } else {
                          z = tmp[n];
                      }
                      num  = z + num;
                      nnum = num.length
                      num  = num.substring(nnum-n, nnum);
                  }
                  return num;
              };
          })();

      WScript.Echo("start");

          for (r = 0x00; r < range; r++) {
              if (spc.test(String.fromCharCode(r))) {
                  WScript.Echo('\\u'+fillZero(r.toString(16), 4));
              }
          }
      })();

;__ce.end("start\n\\u0009\n\\u000a\n\\u000b\n\\u000c\n\\u000d\n\\u0020\n\\u00a0\n\\u1680\n\\u2000\n\\u2001\n\\u2002\n\\u2003\n\\u2004\n\\u2005\n\\u2006\n\\u2007\n\\u2008\n\\u2009\n\\u200a\n\\u2028\n\\u2029\n\\u202f\n\\u205f\n\\u3000\n\\ufeff\n");
