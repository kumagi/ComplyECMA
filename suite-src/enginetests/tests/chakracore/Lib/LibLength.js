/*---
description: chakracore Lib/LibLength.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------



WScript.Echo("Test length : eval:               " + eval.length);
WScript.Echo("Test length : parseInt:           " + parseInt.length);
WScript.Echo("Test length : parseFloat:         " +  parseFloat.length);
WScript.Echo("Test length : isNaN:              " +  isNaN.length);
WScript.Echo("Test length : isFinite:           " +  isFinite.length);
WScript.Echo("Test length : decodeURI:          " +  decodeURI.length);
WScript.Echo("Test length : decodeURIComponent: " + decodeURIComponent.length);
WScript.Echo("Test length : encodeURI:          " +  encodeURI.length);
WScript.Echo("Test length : encodeURIComponent: " + encodeURIComponent.length);
WScript.Echo("");

WScript.Echo("Test length : Object:                                 " + Object.length);
WScript.Echo("Test length : Object.prototype.constructor:           " + Object.prototype.constructor.length);
WScript.Echo("Test length : Object.prototype.hasOwnProperty:        " + Object.prototype.hasOwnProperty.length);
WScript.Echo("Test length : Object.prototype.propertyIsEnumerable:  " + Object.prototype.propertyIsEnumerable.length);
WScript.Echo("Test length : Object.prototype.isPrototypeOf:         " + Object.prototype.isPrototypeOf.length);
WScript.Echo("Test length : Object.prototype.toString:              " + Object.prototype.toString.length);
WScript.Echo("Test length : Object.prototype.toLocaleString:        " + Object.prototype.toLocaleString.length);
WScript.Echo("Test length : Object.prototype.valueOf:               " + Object.prototype.valueOf.length);
WScript.Echo("");

WScript.Echo("Test length : Array:                          " + Array.length);
WScript.Echo("Test length : Array.prototype.constructor:    " + Array.prototype.constructor.length);
WScript.Echo("Test length : Array.prototype.concat:         " + Array.prototype.concat.length);
//WScript.Echo("Test length : Array.prototype.every:        " + Array.prototype.every.length); 
//WScript.Echo("Test length : Array.prototype.filter:       " + Array.prototype.filter.length); 
//WScript.Echo("Test length : Array.prototype.forEach:      " + Array.prototype.forEach.length); 
//WScript.Echo("Test length : Array.prototype.indexOf:      " + Array.prototype.indexOf.length); 
WScript.Echo("Test length : Array.prototype.join:           " + Array.prototype.join.length); 
//WScript.Echo("Test length : Array.prototype.lastIndexOf:  " + Array.prototype.lastIndexOf.length); 
//WScript.Echo("Test length : Array.prototype.map:          " + Array.prototype.map.length); 
//WScript.Echo("Test length : Array.prototype.pop:          " + Array.prototype.pop.length); 
//WScript.Echo("Test length : Array.prototype.push:         " + Array.prototype.push.length); 
//WScript.Echo("Test length : Array.prototype.reduce:       " + Array.prototype.reduce.length);
//WScript.Echo("Test length : Array.prototype.reduceRight:  " + Array.prototype.reduceRight.length); 
WScript.Echo("Test length : Array.prototype.reverse:        " + Array.prototype.reverse.length); 
WScript.Echo("Test length : Array.prototype.shift:          " + Array.prototype.shift.length); 
WScript.Echo("Test length : Array.prototype.slice:          " + Array.prototype.slice.length); 
//WScript.Echo("Test length : Array.prototype.some:         " + Array.prototype.some.length); 
WScript.Echo("Test length : Array.prototype.sort:           " + Array.prototype.sort.length); 
WScript.Echo("Test length : Array.prototype.splice:         " + Array.prototype.splice.length);
WScript.Echo("Test length : Array.prototype.toLocaleString: " + Array.prototype.toLocaleString.length);
WScript.Echo("Test length : Array.prototype.toString:       " + Array.prototype.toString.length); 
WScript.Echo("Test length : Array.prototype.unshift:        " + Array.prototype.unshift.length);
WScript.Echo("");

WScript.Echo("Test length : Error :                                 " +  Error.length);
WScript.Echo("Test length : Error.prototype.constructor :           " + Error.prototype.constructor.length);
WScript.Echo("Test length : Error.prototype.toString :              " + Error.prototype.toString.length);
WScript.Echo("");

WScript.Echo("Test length : EvalError :                             " +  EvalError.length);
WScript.Echo("Test length : EvalError.prototype.constructor :       " + EvalError.prototype.constructor.length);
WScript.Echo("Test length : EvalError.prototype.toString :          " + EvalError.prototype.toString.length);
WScript.Echo("");

WScript.Echo("Test length : RangeError :                            " +  RangeError.length);
WScript.Echo("Test length : RangeError.prototype.constructor :      " + RangeError.prototype.constructor.length);
WScript.Echo("Test length : RangeError.prototype.toString :         " + RangeError.prototype.toString.length);
WScript.Echo("");

WScript.Echo("Test length : ReferenceError :                        " +  ReferenceError.length);
WScript.Echo("Test length : ReferenceError.prototype.constructor :  " + ReferenceError.prototype.constructor.length);
WScript.Echo("Test length : ReferenceError.prototype.toString :     " + ReferenceError.prototype.toString.length);
WScript.Echo("");

WScript.Echo("Test length : SyntaxError :                           " +  SyntaxError.length);
WScript.Echo("Test length : SyntaxError.prototype.constructor :     " + SyntaxError.prototype.constructor.length);
WScript.Echo("Test length : SyntaxError.prototype.toString :        " + SyntaxError.prototype.toString.length);
WScript.Echo("");

WScript.Echo("Test length : TypeError :                             " +  TypeError.length);
WScript.Echo("Test length : TypeError.prototype.constructor :       " + TypeError.prototype.constructor.length);
WScript.Echo("Test length : TypeError.prototype.toString :          " + TypeError.prototype.toString.length);
WScript.Echo("");

WScript.Echo("Test length : URIError :                              " + URIError.length);
WScript.Echo("Test length : URIError.prototype.constructor :        " + URIError.prototype.constructor.length);
WScript.Echo("Test length : URIError.prototype.toString :           " + URIError.prototype.toString.length);
WScript.Echo("");

WScript.Echo("Test length : Boolean :                               " + Boolean.length);                       
WScript.Echo("Test length : Boolean.prototype.constructor :         " + Boolean.prototype.constructor.length); 
//WScript.Echo("Test length : Boolean.prototype.toJSON :              " + Boolean.prototype.toJSON.length);      
WScript.Echo("Test length : Boolean.prototype.toString :            " + Boolean.prototype.toString.length);
WScript.Echo("Test length : Boolean.prototype.valueOf :             " + Boolean.prototype.valueOf.length);
WScript.Echo("");

WScript.Echo("Test length : Date :                              " +  Date.length);            
WScript.Echo("Test length : Date.prototype.constructor :        " +  Date.prototype.constructor.length);
WScript.Echo("Test length : Date.parse :                        " +  Date.parse.length);
//WScript.Echo("Test length : Date.now :                          " +  Date.now.length);
WScript.Echo("Test length : Date.UTC :                          " +  Date.UTC.length);    
WScript.Echo("Test length : Date.prototype.getDate :            " +  Date.prototype.getDate.length);            
WScript.Echo("Test length : Date.prototype.getDay :             " +  Date.prototype.getDay.length);             
WScript.Echo("Test length : Date.prototype.getFullYear :        " +  Date.prototype.getFullYear.length);        
WScript.Echo("Test length : Date.prototype.getHours :           " +  Date.prototype.getHours.length);           
WScript.Echo("Test length : Date.prototype.getMilliseconds :    " +  Date.prototype.getMilliseconds.length);    
WScript.Echo("Test length : Date.prototype.getMinutes :         " +  Date.prototype.getMinutes.length);         
WScript.Echo("Test length : Date.prototype.getMonth :           " +  Date.prototype.getMonth.length);           
WScript.Echo("Test length : Date.prototype.getSeconds :         " +  Date.prototype.getSeconds.length);         
WScript.Echo("Test length : Date.prototype.getTime :            " +  Date.prototype.getTime.length);            
WScript.Echo("Test length : Date.prototype.getTimezoneOffset :  " +  Date.prototype.getTimezoneOffset.length);  
WScript.Echo("Test length : Date.prototype.getUTCDate :         " +  Date.prototype.getUTCDate.length);         
WScript.Echo("Test length : Date.prototype.getUTCDay :          " +  Date.prototype.getUTCDay.length);          
WScript.Echo("Test length : Date.prototype.getUTCFullYear :     " +  Date.prototype.getUTCFullYear.length);     
WScript.Echo("Test length : Date.prototype.getUTCHours :        " +  Date.prototype.getUTCHours.length);        
WScript.Echo("Test length : Date.prototype.getUTCMilliseconds : " +  Date.prototype.getUTCMilliseconds.length); 
WScript.Echo("Test length : Date.prototype.getUTCMinutes :      " +  Date.prototype.getUTCMinutes.length);      
WScript.Echo("Test length : Date.prototype.getUTCMonth :        " +  Date.prototype.getUTCMonth.length);        
WScript.Echo("Test length : Date.prototype.getUTCSeconds :      " +  Date.prototype.getUTCSeconds.length);      
WScript.Echo("Test length : Date.prototype.getYear :            " +  Date.prototype.getYear.length);            
WScript.Echo("Test length : Date.prototype.setDate :            " +  Date.prototype.setDate.length);            
WScript.Echo("Test length : Date.prototype.setFullYear :        " +  Date.prototype.setFullYear.length);        
WScript.Echo("Test length : Date.prototype.setHours :           " +  Date.prototype.setHours.length);           
WScript.Echo("Test length : Date.prototype.setMilliseconds :    " +  Date.prototype.setMilliseconds.length);    
WScript.Echo("Test length : Date.prototype.setMinutes :         " +  Date.prototype.setMinutes.length);         
WScript.Echo("Test length : Date.prototype.setMonth :           " +  Date.prototype.setMonth.length);           
WScript.Echo("Test length : Date.prototype.setSeconds :         " +  Date.prototype.setSeconds.length);         
WScript.Echo("Test length : Date.prototype.setTime :            " +  Date.prototype.setTime.length);            
WScript.Echo("Test length : Date.prototype.setUTCDate :         " +  Date.prototype.setUTCDate.length);         
WScript.Echo("Test length : Date.prototype.setUTCFullYear :     " +  Date.prototype.setUTCFullYear.length);     
WScript.Echo("Test length : Date.prototype.setUTCHours :        " +  Date.prototype.setUTCHours.length);        
WScript.Echo("Test length : Date.prototype.setUTCMilliseconds : " +  Date.prototype.setUTCMilliseconds.length); 
WScript.Echo("Test length : Date.prototype.setUTCMinutes :      " +  Date.prototype.setUTCMinutes.length);      
WScript.Echo("Test length : Date.prototype.setUTCMonth :        " +  Date.prototype.setUTCMonth.length);        
WScript.Echo("Test length : Date.prototype.setUTCSeconds :      " +  Date.prototype.setUTCSeconds.length);      
WScript.Echo("Test length : Date.prototype.setYear :            " +  Date.prototype.setYear.length);            
WScript.Echo("Test length : Date.prototype.toDateString :       " +  Date.prototype.toDateString.length);       
//WScript.Echo("Test length : Date.prototype.toISOString :        " +  Date.prototype.toISOString.length);        
//WScript.Echo("Test length : Date.prototype.toJSON :             " +  Date.prototype.toJSON.length);             
WScript.Echo("Test length : Date.prototype.toLocaleDateString : " +  Date.prototype.toLocaleDateString.length); 
WScript.Echo("Test length : Date.prototype.toLocaleString :     " +  Date.prototype.toLocaleString.length);     
WScript.Echo("Test length : Date.prototype.toLocaleTimeString : " +  Date.prototype.toLocaleTimeString.length); 
WScript.Echo("Test length : Date.prototype.toString :           " +  Date.prototype.toString.length);           
WScript.Echo("Test length : Date.prototype.toTimeString :       " +  Date.prototype.toTimeString.length);       
WScript.Echo("Test length : Date.prototype.toUTCString :        " +  Date.prototype.toUTCString.length);
WScript.Echo("Test length : Date.prototype.valueOf :            " +  Date.prototype.valueOf.length);
WScript.Echo("");

WScript.Echo("Test length : Function :                          " +  Function.length);                      
WScript.Echo("Test length : Function.prototype.constructor :    " +  Function.prototype.constructor.length);
WScript.Echo("Test length : Function.apply :                    " +  Function.apply.length);                
//WScript.Echo("Test length : Function.bind :                     " +  Function.bind.length);                 
WScript.Echo("Test length : Function.call :                     " +  Function.call.length);
WScript.Echo("Test length : Function.toString :                 " + Function.toString.length);
WScript.Echo("");

WScript.Echo("Test length : Math.abs :    " +  Math.abs.length);   
WScript.Echo("Test length : Math.acos :   " +  Math.acos.length);  
WScript.Echo("Test length : Math.asin :   " +  Math.asin.length);  
WScript.Echo("Test length : Math.atan :   " +  Math.atan.length);  
WScript.Echo("Test length : Math.atan2 :  " +  Math.atan2.length); 
WScript.Echo("Test length : Math.ceil :   " +  Math.ceil.length);  
WScript.Echo("Test length : Math.cos :    " +  Math.cos.length);   
WScript.Echo("Test length : Math.exp :    " +  Math.exp.length);   
WScript.Echo("Test length : Math.floor :  " +  Math.floor.length); 
WScript.Echo("Test length : Math.log :    " +  Math.log.length);   
WScript.Echo("Test length : Math.max :    " +  Math.max.length);   
WScript.Echo("Test length : Math.min :    " +  Math.min.length);   
WScript.Echo("Test length : Math.pow :    " +  Math.pow.length);   
WScript.Echo("Test length : Math.random : " +  Math.random.length);
WScript.Echo("Test length : Math.round :  " +  Math.round.length); 
WScript.Echo("Test length : Math.sin :    " +  Math.sin.length);   
WScript.Echo("Test length : Math.sqrt :   " +  Math.sqrt.length);  
WScript.Echo("Test length : Math.tan :    " +  Math.tan.length);
WScript.Echo("");

WScript.Echo("Test length : Number :                            " +  Number.length);                         
WScript.Echo("Test length : Number.prototype.constructor :      " +  Number.prototype.constructor.length);   
WScript.Echo("Test length : Number.prototype.toExponential :    " +  Number.prototype.toExponential.length); 
WScript.Echo("Test length : Number.prototype.toFixed :          " +  Number.prototype.toFixed.length);       
WScript.Echo("Test length : Number.prototype.toPrecision :      " +  Number.prototype.toPrecision.length);   
//WScript.Echo("Test length : Number.prototype.toJSON :           " +  Number.prototype.toJSON.length);        
WScript.Echo("Test length : Number.prototype.toLocaleString :   " +  Number.prototype.toLocaleString.length);
WScript.Echo("Test length : Number.prototype.toString :         " +  Number.prototype.toString.length);      
WScript.Echo("Test length : Number.prototype.valueOf :          " +  Number.prototype.valueOf.length);       
WScript.Echo("");

WScript.Echo("Test length : RegExp :                        " +  RegExp.length);
WScript.Echo("Test length : RegExp.prototype.constructor :  " +  RegExp.prototype.constructor.length);         
WScript.Echo("Test length : RegExp.prototype.exec :         " +  RegExp.prototype.exec.length);    
WScript.Echo("Test length : RegExp.prototype.test :         " +  RegExp.prototype.test.length);    
WScript.Echo("Test length : RegExp.prototype.toString :     " +  RegExp.prototype.toString.length);
WScript.Echo("");

WScript.Echo("Test length : String :                             " +  String.length);                            
WScript.Echo("Test length : String.prototype.constructor :       " +  String.prototype.constructor.length);      
WScript.Echo("Test length : String.fromCharCode :                " +  String.fromCharCode.length);               
WScript.Echo("Test length : String.prototype.charAt :            " +  String.prototype.charAt.length);           
WScript.Echo("Test length : String.prototype.charCodeAt :        " +  String.prototype.charCodeAt.length);       
WScript.Echo("Test length : String.prototype.concat :            " +  String.prototype.concat.length);           
WScript.Echo("Test length : String.prototype.indexOf :           " +  String.prototype.indexOf.length);          
WScript.Echo("Test length : String.prototype.lastIndexOf :       " +  String.prototype.lastIndexOf.length);      
WScript.Echo("Test length : String.prototype.localeCompare :     " +  String.prototype.localeCompare.length);    
WScript.Echo("Test length : String.prototype.match :             " +  String.prototype.match.length);            
WScript.Echo("Test length : String.prototype.replace :           " +  String.prototype.replace.length);          
WScript.Echo("Test length : String.prototype.search :            " +  String.prototype.search.length);           
WScript.Echo("Test length : String.prototype.slice :             " +  String.prototype.slice.length);            
WScript.Echo("Test length : String.prototype.split :             " +  String.prototype.split.length);            
WScript.Echo("Test length : String.prototype.substring :         " +  String.prototype.substring.length);        
WScript.Echo("Test length : String.prototype.substr :            " +  String.prototype.substr.length);           
//WScript.Echo("Test length : String.prototype.toJSON :            " +  String.prototype.toJSON.length);           
WScript.Echo("Test length : String.prototype.toLocaleLowerCase : " +  String.prototype.toLocaleLowerCase.length);
WScript.Echo("Test length : String.prototype.toLocaleUpperCase : " +  String.prototype.toLocaleUpperCase.length);
WScript.Echo("Test length : String.prototype.toLowerCase :       " +  String.prototype.toLowerCase.length);      
WScript.Echo("Test length : String.prototype.toString :          " +  String.prototype.toString.length);         
WScript.Echo("Test length : String.prototype.toUpperCase :       " +  String.prototype.toUpperCase.length);      
//WScript.Echo("Test length : String.prototype.trim :              " +  String.prototype.trim.length);             
WScript.Echo("Test length : String.prototype.valueOf :           " +  String.prototype.valueOf.length);
WScript.Echo("");

WScript.Echo("Test length : ActiveX :                             " + String.length);
WScript.Echo("Test length : ActiveX.prototype.constructor :       " + String.prototype.constructor.length);      



           
  
          
        
        
   
;__ce.end("Test length : eval:               1\nTest length : parseInt:           2\nTest length : parseFloat:         1\nTest length : isNaN:              1\nTest length : isFinite:           1\nTest length : decodeURI:          1\nTest length : decodeURIComponent: 1\nTest length : encodeURI:          1\nTest length : encodeURIComponent: 1\n\nTest length : Object:                                 1\nTest length : Object.prototype.constructor:           1\nTest length : Object.prototype.hasOwnProperty:        1\nTest length : Object.prototype.propertyIsEnumerable:  1\nTest length : Object.prototype.isPrototypeOf:         1\nTest length : Object.prototype.toString:              0\nTest length : Object.prototype.toLocaleString:        0\nTest length : Object.prototype.valueOf:               0\n\nTest length : Array:                          1\nTest length : Array.prototype.constructor:    1\nTest length : Array.prototype.concat:         1\nTest length : Array.prototype.join:           1\nTest length : Array.prototype.reverse:        0\nTest length : Array.prototype.shift:          0\nTest length : Array.prototype.slice:          2\nTest length : Array.prototype.sort:           1\nTest length : Array.prototype.splice:         2\nTest length : Array.prototype.toLocaleString: 0\nTest length : Array.prototype.toString:       0\nTest length : Array.prototype.unshift:        1\n\nTest length : Error :                                 1\nTest length : Error.prototype.constructor :           1\nTest length : Error.prototype.toString :              0\n\nTest length : EvalError :                             1\nTest length : EvalError.prototype.constructor :       1\nTest length : EvalError.prototype.toString :          0\n\nTest length : RangeError :                            1\nTest length : RangeError.prototype.constructor :      1\nTest length : RangeError.prototype.toString :         0\n\nTest length : ReferenceError :                        1\nTest length : ReferenceError.prototype.constructor :  1\nTest length : ReferenceError.prototype.toString :     0\n\nTest length : SyntaxError :                           1\nTest length : SyntaxError.prototype.constructor :     1\nTest length : SyntaxError.prototype.toString :        0\n\nTest length : TypeError :                             1\nTest length : TypeError.prototype.constructor :       1\nTest length : TypeError.prototype.toString :          0\n\nTest length : URIError :                              1\nTest length : URIError.prototype.constructor :        1\nTest length : URIError.prototype.toString :           0\n\nTest length : Boolean :                               1\nTest length : Boolean.prototype.constructor :         1\nTest length : Boolean.prototype.toString :            0\nTest length : Boolean.prototype.valueOf :             0\n\nTest length : Date :                              7\nTest length : Date.prototype.constructor :        7\nTest length : Date.parse :                        1\nTest length : Date.UTC :                          7\nTest length : Date.prototype.getDate :            0\nTest length : Date.prototype.getDay :             0\nTest length : Date.prototype.getFullYear :        0\nTest length : Date.prototype.getHours :           0\nTest length : Date.prototype.getMilliseconds :    0\nTest length : Date.prototype.getMinutes :         0\nTest length : Date.prototype.getMonth :           0\nTest length : Date.prototype.getSeconds :         0\nTest length : Date.prototype.getTime :            0\nTest length : Date.prototype.getTimezoneOffset :  0\nTest length : Date.prototype.getUTCDate :         0\nTest length : Date.prototype.getUTCDay :          0\nTest length : Date.prototype.getUTCFullYear :     0\nTest length : Date.prototype.getUTCHours :        0\nTest length : Date.prototype.getUTCMilliseconds : 0\nTest length : Date.prototype.getUTCMinutes :      0\nTest length : Date.prototype.getUTCMonth :        0\nTest length : Date.prototype.getUTCSeconds :      0\nTest length : Date.prototype.getYear :            0\nTest length : Date.prototype.setDate :            1\nTest length : Date.prototype.setFullYear :        3\nTest length : Date.prototype.setHours :           4\nTest length : Date.prototype.setMilliseconds :    1\nTest length : Date.prototype.setMinutes :         3\nTest length : Date.prototype.setMonth :           2\nTest length : Date.prototype.setSeconds :         2\nTest length : Date.prototype.setTime :            1\nTest length : Date.prototype.setUTCDate :         1\nTest length : Date.prototype.setUTCFullYear :     3\nTest length : Date.prototype.setUTCHours :        4\nTest length : Date.prototype.setUTCMilliseconds : 1\nTest length : Date.prototype.setUTCMinutes :      3\nTest length : Date.prototype.setUTCMonth :        2\nTest length : Date.prototype.setUTCSeconds :      2\nTest length : Date.prototype.setYear :            1\nTest length : Date.prototype.toDateString :       0\nTest length : Date.prototype.toLocaleDateString : 0\nTest length : Date.prototype.toLocaleString :     0\nTest length : Date.prototype.toLocaleTimeString : 0\nTest length : Date.prototype.toString :           0\nTest length : Date.prototype.toTimeString :       0\nTest length : Date.prototype.toUTCString :        0\nTest length : Date.prototype.valueOf :            0\n\nTest length : Function :                          1\nTest length : Function.prototype.constructor :    1\nTest length : Function.apply :                    2\nTest length : Function.call :                     1\nTest length : Function.toString :                 0\n\nTest length : Math.abs :    1\nTest length : Math.acos :   1\nTest length : Math.asin :   1\nTest length : Math.atan :   1\nTest length : Math.atan2 :  2\nTest length : Math.ceil :   1\nTest length : Math.cos :    1\nTest length : Math.exp :    1\nTest length : Math.floor :  1\nTest length : Math.log :    1\nTest length : Math.max :    2\nTest length : Math.min :    2\nTest length : Math.pow :    2\nTest length : Math.random : 0\nTest length : Math.round :  1\nTest length : Math.sin :    1\nTest length : Math.sqrt :   1\nTest length : Math.tan :    1\n\nTest length : Number :                            1\nTest length : Number.prototype.constructor :      1\nTest length : Number.prototype.toExponential :    1\nTest length : Number.prototype.toFixed :          1\nTest length : Number.prototype.toPrecision :      1\nTest length : Number.prototype.toLocaleString :   0\nTest length : Number.prototype.toString :         1\nTest length : Number.prototype.valueOf :          0\n\nTest length : RegExp :                        2\nTest length : RegExp.prototype.constructor :  2\nTest length : RegExp.prototype.exec :         1\nTest length : RegExp.prototype.test :         1\nTest length : RegExp.prototype.toString :     0\n\nTest length : String :                             1\nTest length : String.prototype.constructor :       1\nTest length : String.fromCharCode :                1\nTest length : String.prototype.charAt :            1\nTest length : String.prototype.charCodeAt :        1\nTest length : String.prototype.concat :            1\nTest length : String.prototype.indexOf :           1\nTest length : String.prototype.lastIndexOf :       1\nTest length : String.prototype.localeCompare :     1\nTest length : String.prototype.match :             1\nTest length : String.prototype.replace :           2\nTest length : String.prototype.search :            1\nTest length : String.prototype.slice :             2\nTest length : String.prototype.split :             2\nTest length : String.prototype.substring :         2\nTest length : String.prototype.substr :            2\nTest length : String.prototype.toLocaleLowerCase : 0\nTest length : String.prototype.toLocaleUpperCase : 0\nTest length : String.prototype.toLowerCase :       0\nTest length : String.prototype.toString :          0\nTest length : String.prototype.toUpperCase :       0\nTest length : String.prototype.valueOf :           0\n\nTest length : ActiveX :                             1\nTest length : ActiveX.prototype.constructor :       1\n");
