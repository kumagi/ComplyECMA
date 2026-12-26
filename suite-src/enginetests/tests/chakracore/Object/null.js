/*---
description: chakracore Object/null.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

function write(v) { WScript.Echo(v + ""); }

var count = 0; 
var total = 0;

var x = null;

try { write(x.y);  } catch (e) { write(count++ + " " + e.message); } total++;
try { x.y = 5;     } catch (e) { write(count++ + " " + e.message); } total++;
try { delete x.y;  } catch (e) { write(count++ + " " + e.message); } total++;

try { write(x[6]); } catch (e) { write(count++ + " " + e.message); } total++;
try { x[6] = 7;    } catch (e) { write(count++ + " " + e.message); } total++;
try { delete x[6]  } catch (e) { write(count++ + " " + e.message); } total++;

x = undefined;

try { write(x.y);  } catch (e) { write(count++ + " " + e.message); } total++;
try { x.y = 5;     } catch (e) { write(count++ + " " + e.message); } total++;
try { delete x.y;  } catch (e) { write(count++ + " " + e.message); } total++;

try { write(x[6]); } catch (e) { write(count++ + " " + e.message); } total++;
try { x[6] = 7;    } catch (e) { write(count++ + " " + e.message); } total++;
try { delete x[6]  } catch (e) { write(count++ + " " + e.message); } total++;

var a = [ null ];

try { write(a[0].y);  } catch (e) { write(count++ + " " + e.message); } total++;
try { a[0].y = 5;     } catch (e) { write(count++ + " " + e.message); } total++;
try { delete a[0].y;  } catch (e) { write(count++ + " " + e.message); } total++;

try { write(a[0][6]); } catch (e) { write(count++ + " " + e.message); } total++;
try { a[0][6] = 7;    } catch (e) { write(count++ + " " + e.message); } total++;
try { delete a[0][6]  } catch (e) { write(count++ + " " + e.message); } total++;

a = [ undefined ];

try { write(a[0].y);  } catch (e) { write(count++ + " " + e.message); } total++;
try { a[0].y = 5;     } catch (e) { write(count++ + " " + e.message); } total++;
try { delete a[0].y;  } catch (e) { write(count++ + " " + e.message); } total++;

try { write(a[0][6]); } catch (e) { write(count++ + " " + e.message); } total++;
try { a[0][6] = 7;    } catch (e) { write(count++ + " " + e.message); } total++;
try { delete a[0][6]  } catch (e) { write(count++ + " " + e.message); } total++;

var o = { z : null }

try { write(o.z.y);   } catch (e) { write(count++ + " " + e.message); } total++;
try { o.z.y = 5;      } catch (e) { write(count++ + " " + e.message); } total++;
try { delete o.z.y;   } catch (e) { write(count++ + " " + e.message); } total++;

try { write(o.z[6]);  } catch (e) { write(count++ + " " + e.message); } total++;
try { o.z[6] = 7;     } catch (e) { write(count++ + " " + e.message); } total++;
try { delete o.z[6]   } catch (e) { write(count++ + " " + e.message); } total++;

o = { z : undefined }

try { write(o.z.y);   } catch (e) { write(count++ + " " + e.message); } total++;
try { o.z.y = 5;      } catch (e) { write(count++ + " " + e.message); } total++;
try { delete o.z.y;   } catch (e) { write(count++ + " " + e.message); } total++;

try { write(o.z[6]);  } catch (e) { write(count++ + " " + e.message); } total++;
try { o.z[6] = 7;     } catch (e) { write(count++ + " " + e.message); } total++;
try { delete o.z[6]   } catch (e) { write(count++ + " " + e.message); } total++;

write("count: " + count + " total: " + total);
;__ce.end("0 Unable to get property 'y' of undefined or null reference\n1 Unable to set property 'y' of undefined or null reference\n2 Unable to delete property 'y' of undefined or null reference\n3 Unable to get property '6' of undefined or null reference\n4 Unable to set property '6' of undefined or null reference\n5 Unable to delete property '6' of undefined or null reference\n6 Unable to get property 'y' of undefined or null reference\n7 Unable to set property 'y' of undefined or null reference\n8 Unable to delete property 'y' of undefined or null reference\n9 Unable to get property '6' of undefined or null reference\n10 Unable to set property '6' of undefined or null reference\n11 Unable to delete property '6' of undefined or null reference\n12 Unable to get property 'y' of undefined or null reference\n13 Unable to set property 'y' of undefined or null reference\n14 Unable to delete property 'y' of undefined or null reference\n15 Unable to get property '6' of undefined or null reference\n16 Unable to set property '6' of undefined or null reference\n17 Unable to delete property '6' of undefined or null reference\n18 Unable to get property 'y' of undefined or null reference\n19 Unable to set property 'y' of undefined or null reference\n20 Unable to delete property 'y' of undefined or null reference\n21 Unable to get property '6' of undefined or null reference\n22 Unable to set property '6' of undefined or null reference\n23 Unable to delete property '6' of undefined or null reference\n24 Unable to get property 'y' of undefined or null reference\n25 Unable to set property 'y' of undefined or null reference\n26 Unable to delete property 'y' of undefined or null reference\n27 Unable to get property '6' of undefined or null reference\n28 Unable to set property '6' of undefined or null reference\n29 Unable to delete property '6' of undefined or null reference\n30 Unable to get property 'y' of undefined or null reference\n31 Unable to set property 'y' of undefined or null reference\n32 Unable to delete property 'y' of undefined or null reference\n33 Unable to get property '6' of undefined or null reference\n34 Unable to set property '6' of undefined or null reference\n35 Unable to delete property '6' of undefined or null reference\ncount: 36 total: 36\n");
