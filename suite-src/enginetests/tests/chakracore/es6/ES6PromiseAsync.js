/*---
description: chakracore es6/ES6PromiseAsync.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict, async]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft Corporation and contributors. All rights reserved.
// Copyright (c) 2021 ChakraCore Project Contributors. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

// ES6 Promise async tests -- verifies functionality of promise async operations 

function echo(str) {
    WScript.Echo(str);
}

function getAsyncFulfilledPromise(t, v, fail) {
    fail = fail || false;
    var p = new Promise(
        function(resolve,reject) {
            if (fail) {
                WScript.SetTimeout(function() { reject(v) }, 0);
            } else {
                WScript.SetTimeout(function() { resolve(v) }, 0);
            }
        }
    );
    
    p.then(
        function(result) {
            echo(t + v + ' success: ' + result);
        },
        function(err) {
            echo(t + v + ' failure: ' + err);
        }
    );
    
    return p;
}

function getAsyncResolvePromise(t, v) {
    return getAsyncFulfilledPromise(t, v, false);
}

function getAsyncRejectPromise(t, v) {
    return getAsyncFulfilledPromise(t, v, true);
}

// Copy promise and attempt to call resolve handler twice.
// Since we can only call the Promise.all resolve handlers once, we can tamper with the result value for this promise.
function tamper(p, result, useresult) {
    return Object.assign(p, {
        then(onFulfilled, onRejected) {
            if (useresult) {
                onFulfilled(result);
            } else {
                onFulfilled();
            }
            return Promise.prototype.then.call(this, onFulfilled, onRejected);
        }
    });
}

var tests = [
    {
        name: "Promise basic behavior",
        body: function (index) {
            var promise = new Promise(
                function(resolve,reject) {
                    echo('Test #' + index + ' - Executor function called synchronously');
                    resolve('basic:success');
                }
            );
            
            promise.then(
                function(result) {
                    echo('Test #' + index + ' - Success handler called with result = ' + result);
                },
                function(err) {
                    echo('Test #' + index + ' - Error handler called with err = ' + err);
                }
            );
        }
    },
    {
        name: "Promise basic error behavior",
        body: function (index) {
            var promise = new Promise(
                function(resolve,reject) {
                    echo('Test #' + index + ' - Executor function called synchronously');
                    reject('basic:error');
                }
            );
            
            promise.then(
                function(result) {
                    echo('Test #' + index + ' - Success handler called with result = ' + result);
                },
                function(err) {
                    echo('Test #' + index + ' - Error handler called with err = ' + err);
                }
            );
        }
    },
    {
        name: "Promise with multiple then handlers",
        body: function (index) {
            var promise = new Promise(
                function(resolve,reject) {
                    resolve('multithen:success');
                }
            );
            
            promise.then(
                function(result) {
                    echo('Test #' + index + ' - Success handler #1 called with result = ' + result);
                },
                function(err) {
                    echo('Test #' + index + ' - Error handler #1 called with err = ' + err);
                }
            );
            
            promise.then(
                function(result) {
                    echo('Test #' + index + ' - Success handler #2 called with result = ' + result);
                },
                function(err) {
                    echo('Test #' + index + ' - Error handler #2 called with err = ' + err);
                }
            );
            
            promise.then(
                function(result) {
                    echo('Test #' + index + ' - Success handler #3 called with result = ' + result);
                },
                function(err) {
                    echo('Test #' + index + ' - Error handler #3 called with err = ' + err);
                }
            );
        }
    },
    {
        name: "Promise with chained then handlers",
        body: function (index) {
            var promise = new Promise(
                function(resolve,reject) {
                    resolve('chain:success1');
                }
            );
            
            promise.then(
                function(result) {
                    echo('Test #' + index + ' - Success handler #1 called with result = ' + result);
                    
                    return new Promise(
                        function(resolve,reject) {
                            resolve('chain:success2');
                        }
                    );
                },
                function(err) {
                    echo('Test #' + index + ' - Error handler #1 called with err = ' + err);
                }
            ).then(
                function(result) {
                    echo('Test #' + index + ' - Success handler #2 called with result = ' + result);
                },
                function(err) {
                    echo('Test #' + index + ' - Error handler #2 called with err = ' + err);
                }
            );
        }
    },
    {
        name: "Promise with a throwing executor function",
        body: function (index) {
            var promise = new Promise(
                function(resolve,reject) {
                    throw 'basic:throw';
                }
            );
            
            promise.then(
                function(result) {
                    echo('Test #' + index + ' - Success handler called with result = ' + result);
                },
                function(err) {
                    echo('Test #' + index + ' - Error handler called with err = ' + err);
                }
            );
        }
    },
    {
        name: "Promise with a potential thenable that throws when getting the 'then' property",
        body: function (index) {
            var promise = new Promise(
                function(resolve,reject) {
                    resolve('thenable.get:unused');
                }
            );
           
            promise.then(
                function(result) {
                    echo('Test #' + index + ' - Success handler #1 called with result = ' + result);
                    return { get then() { throw 'thenable.get:error!'; } };
                },
                function(err) {
                    echo('Test #' + index + ' - Error handler #1 called with err = ' + err);
                }
            ).then(
                function(result) {
                    echo('Test #' + index + ' - Success handler #2 called with result = ' + result);
                },
                function(err) {
                    echo('Test #' + index + ' - Error handler #2 called with err = ' + err);
                }
            );
        }
    },
    {
        name: "Promise with a potential thenable that throws when calling the 'then' function",
        body: function (index) {
            var promise = new Promise(
                function(resolve,reject) {
                    resolve('thenable.call:unused');
                }
            );
           
            promise.then(
                function(result) {
                    echo('Test #' + index + ' - Success handler #1 called with result = ' + result);
                    return { then: function() { throw 'thenable.call:error!'; } };
                },
                function(err) {
                    echo('Test #' + index + ' - Error handler #1 called with err = ' + err);
                }
            ).then(
                function(result) {
                    echo('Test #' + index + ' - Success handler #2 called with result = ' + result);
                },
                function(err) {
                    echo('Test #' + index + ' - Error handler #2 called with err = ' + err);
                }
            );
        }
    },
    {
        name: "Promise with a success handler that throws when called",
        body: function (index) {
            var promise = new Promise(
                function(resolve,reject) {
                    resolve('success.throw:unused');
                }
            );
           
            promise.then(
                function(result) {
                    echo('Test #' + index + ' - Success handler #1 called with result = ' + result);
                    throw 'success.throw:error';
                },
                function(err) {
                    echo('Test #' + index + ' - Error handler #1 called with err = ' + err);
                }
            ).then(
                function(result) {
                    echo('Test #' + index + ' - Success handler #2 called with result = ' + result);
                },
                function(err) {
                    echo('Test #' + index + ' - Error handler #2 called with err = ' + err);
                }
            );
        }
    },
    {
        name: "Promise with an error handler that throws when called",
        body: function (index) {
            var promise = new Promise(
                function(resolve,reject) {
                    reject('error.throw:unused');
                }
            );
           
            promise.then(
                function(result) {
                    echo('Test #' + index + ' - Success handler #1 called with result = ' + result);
                },
                function(err) {
                    echo('Test #' + index + ' - Error handler #1 called with err = ' + err);
                    throw 'error.throw:error';
                }
            ).then(
                function(result) {
                    echo('Test #' + index + ' - Success handler #2 called with result = ' + result);
                },
                function(err) {
                    echo('Test #' + index + ' - Error handler #2 called with err = ' + err);
                }
            );
        }
    },
    {
        name: "Promise with an executor function that creates a self-resolution error",
        body: function (index) {
            var promise = new Promise(
                function(resolve,reject) {
                    WScript.SetTimeout(
                        function() {
                            resolve(promise);
                        },
                        0
                    );
                }
            );
           
            promise.then(
                function(result) {
                    echo('Test #' + index + ' - Success handler called with result = ' + result);
                },
                function(err) {
                    echo('Test #' + index + ' - Error handler called with err = ' + err);
                }
            );
        }
    },
    {
        name: "Promise basic catch behavior",
        body: function (index) {
            var promise = new Promise(
                function(resolve,reject) {
                    reject('error');
                }
            );
            
            promise.catch(
                function(err) {
                    echo('Test #' + index + ' - Catch handler called with err = ' + err);
                }
            );
        }
    },
    {
        name: "Promise chained catch behavior",
        body: function (index) {
            var promise = new Promise(
                function(resolve,reject) {
                    reject('error1');
                }
            );
            
            promise.catch(
                function(err) {
                    echo('Test #' + index + ' - Catch handler #1 called with err = ' + err);
                    throw 'error2';
                }
            ).catch(
                function(err) {
                    echo('Test #' + index + ' - Catch handler #2 called with err = ' + err);
                }
            );
        }
    },
    {
        name: "Promise then and catch interleaved",
        body: function (index) {
            var promise = new Promise(
                function(resolve,reject) {
                    reject('error1');
                }
            );
            
            promise.catch(
                function(err) {
                    echo('Test #' + index + ' - Catch handler #1 called with err = ' + err);
                    return 'ok';
                }
            ).then(
                function(result) {
                    echo('Test #' + index + ' - Success handler #1 called with result = ' + result);
                    throw 'error2';
                },
                function(err) {
                    echo('Test #' + index + ' - Error handler #1 called with err = ' + err);
                }
            ).catch(
                function(err) {
                    echo('Test #' + index + ' - Catch handler #2 called with err = ' + err);
                }
            );
        }
    },
    {
        name: "Promise identity function is used when no success handler is provided",
        body: function (index) {
            var promise = new Promise(
                function(resolve,reject) {
                    resolve('success');
                }
            );
            
            promise.then(
                undefined,
                function(err) {
                    echo('Test #' + index + ' - Error handler #1 called with err = ' + err);
                }
            ).then(
                function(result) {
                    echo('Test #' + index + ' - Success handler #1 called with result = ' + result);
                },
                function(err) {
                    echo('Test #' + index + ' - Error handler #2 called with err = ' + err);
                }
            );
        }
    },
    {
        name: "Promise thrower function is used when no error handler is provided",
        body: function (index) {
            var promise = new Promise(
                function(resolve,reject) {
                    reject('failure');
                }
            );
            
            promise.then(
                function(result) {
                    echo('Test #' + index + ' - Success handler #1 called with result = ' + result);
                },
                undefined
            ).then(
                function(result) {
                    echo('Test #' + index + ' - Success handler #2 called with result = ' + result);
                },
                undefined
            ).catch(
                function(err) {
                    echo('Test #' + index + ' - Catch handler #1 called with err = ' + err);
                }
            );
        }
    },
    {
        name: "Promise.resolve creates a fulfilled resolved promise",
        body: function (index) {
            var promise = Promise.resolve('resolved promise result');
            
            promise.then(
                function(result) {
                    echo('Test #' + index + ' - Success handler #1 called with result = ' + result);
                }
            );
        }
    },
    {
        name: "Promise.resolve called with a promise returns the same promise",
        body: function (index) {
            var promise = Promise.resolve(42);
            var wrappedPromise = Promise.resolve(promise);
            
            if (promise !== wrappedPromise) {
                echo('Test #' + index + ' - Promise.resolve returns a new promise object!');
            }
        }
    },
    {
        name: "Promise.reject creates a fulfilled rejected promise",
        body: function (index) {
            var promise = Promise.reject('rejected promise result');
            
            promise.catch(
                function(err) {
                    echo('Test #' + index + ' - Catch handler #1 called with err = ' + err);
                }
            );
        }
    },
    {
        name: "Promise.reject called with a promise returns a promise for that promise",
        body: function (index) {
            var promise = Promise.reject(42);
            var wrappedPromise = Promise.reject(promise);
            
            if (promise === wrappedPromise) {
                echo('Test #' + index + ' - Promise.reject does not return a new promise object!');
            }
        }
    },
    {
        name: "Promise.race with an object containing a non-function iterator property",
        body: function (index) {
            var objectWithNonObjectIterator = {
                [Symbol.iterator]: 123
            };
            
            var p = Promise.race(objectWithNonObjectIterator);
            p.catch(
                function(err) {
                    echo('Test #' + index + ' - Catch handler #1 called with err = ' + err);
                }
            );
        }
    },
    {
        name: "Promise.race with this argument missing the resolve function",
        body: function (index) {
            var _resolve = Promise.resolve;
            Promise.resolve = undefined;
            
            var p = Promise.race([Promise.reject(42)]);
            p.catch(
                function(err) {
                    echo('Test #' + index + ' - Catch handler #1 called with err = ' + err);
                }
            );
            
            Promise.resolve = _resolve;
        }
    },
    {
        name: "Promise.race with this argument resolve function returning a non-object",
        body: function (index) {
            var _resolve = Promise.resolve;
            Promise.resolve = function() { return undefined; };
            
            var p = Promise.race([Promise.reject(42)]);
            p.catch(
                function(err) {
                    echo('Test #' + index + ' - Catch handler #1 called with err = ' + err);
                }
            );
            
            Promise.resolve = _resolve;
        }
    },
    {
        name: "Promise.race with this argument resolve function returning an object with no then function",
        body: function (index) {
            var _resolve = Promise.resolve;
            Promise.resolve = function() { return {}; };
            
            var p = Promise.race([Promise.reject(42)]);
            p.catch(
                function(err) {
                    echo('Test #' + index + ' - Catch handler #1 called with err = ' + err);
                }
            );
            
            Promise.resolve = _resolve;
        }
    },
    {
        name: "Promise.race with an object containing an iterator that throws",
        body: function (index) {
            var objectWithIterator = {
                [Symbol.iterator]: function() {
                    return {
                        next: function () { 
                            throw new TypeError('failure inside iterator');
                        }
                    };
                }
            };
            
            var p = Promise.race(objectWithIterator);
            p.catch(
                function(err) {
                    echo('Test #' + index + ' - Catch handler #1 called with err = ' + err);
                }
            );
        }
    },
    {
        name: "Promise.race still returns a rejected promise if anything throws while iterating, even if resolved promises are encountered",
        body: function (index) {
            var objectWithIterator = {
                [Symbol.iterator]: function() {
                    return {
                        i: 0,
                        next: function () { 
                            if (this.i > 2)
                            {
                                throw new TypeError('failure inside iterator');
                            }
                            
                            this.i++;
                            
                            return {
                                done: this.i == 5,
                                value: Promise.resolve('resolved promise completion #' + this.i)
                            };
                        }
                    };
                }
            };
            
            var p = Promise.race(objectWithIterator);
            p.then(
                function(result) {
                    echo('Test #' + index + ' - Success handler #1 called with result = ' + result);
                },
                function(err) {
                    echo('Test #' + index + ' - Error handler #1 called with err = ' + err);
                }
            );
        }
    },
    {
        name: "Promise.race fulfills with the same value as the first encountered resolved promise",
        body: function (index) {
            var promises = [
                new Promise(function() {}),
                Promise.resolve('first promise'),
                Promise.resolve('second promise'),
                Promise.reject('third promise')
            ];
            
            var p = Promise.race(promises);
            p.then(
                function(result) {
                    echo('Test #' + index + ' - Success handler #1 called with result = ' + result);
                },
                function(err) {
                    echo('Test #' + index + ' - Error handler #1 called with err = ' + err);
                }
            );
        }
    },
    {
        name: "Promise.race fulfills with the same value as the first encountered resolved promise (promises complete async)",
        body: function (index) {
            var promises = [
                new Promise(function() {}),
                getAsyncResolvePromise('Test #' + index + ' - ', 'p1'),
                getAsyncResolvePromise('Test #' + index + ' - ', 'p2'),
                getAsyncRejectPromise('Test #' + index + ' - ', 'p3')
            ];
            
            var p = Promise.race(promises);
            p.then(
                function(result) {
                    echo('Test #' + index + ' - Success handler #1 called with result = ' + result);
                },
                function(err) {
                    echo('Test #' + index + ' - Error handler #1 called with err = ' + err);
                }
            );
        }
    },
    {
        name: "Promise.race fulfills with the same value as the first encountered rejected promise (promises complete async)",
        body: function (index) {
            var promises = [
                new Promise(function() {}),
                getAsyncRejectPromise('Test #' + index + ' - ', 'p1'),
                getAsyncResolvePromise('Test #' + index + ' - ', 'p2'),
                getAsyncResolvePromise('Test #' + index + ' - ', 'p3')
            ];
            
            var p = Promise.race(promises);
            p.then(
                function(result) {
                    echo('Test #' + index + ' - Success handler #1 called with result = ' + result);
                },
                function(err) {
                    echo('Test #' + index + ' - Error handler #1 called with err = ' + err);
                }
            );
        }
    },
    {
        name: "Promise.race passes each element in it's argument to Promise.resolve",
        body: function (index) {
            var promises = [
                'first promise value',
                42,
                new TypeError('some error')
            ];
            
            var p = Promise.race(promises);
            p.then(
                function(result) {
                    echo('Test #' + index + ' - Success handler #1 called with result = ' + result);
                },
                function(err) {
                    echo('Test #' + index + ' - Error handler #1 called with err = ' + err);
                }
            );
        }
    },
    {
        name: "Promise.all with an object containing a non-function iterator property",
        body: function (index) {
            var objectWithNonObjectIterator = {
                [Symbol.iterator]: 123
            };
            
            var p = Promise.all(objectWithNonObjectIterator);
            p.catch(
                function(err) {
                    echo('Test #' + index + ' - Catch handler #1 called with err = ' + err);
                }
            );
        }
    },
    {
        name: "Promise.all with this argument missing the resolve function",
        body: function (index) {
            var _resolve = Promise.resolve;
            Promise.resolve = undefined;
            
            var p = Promise.all([Promise.reject(42)]);
            p.catch(
                function(err) {
                    echo('Test #' + index + ' - Catch handler #1 called with err = ' + err);
                }
            );
            
            Promise.resolve = _resolve;
        }
    },
    {
        name: "Promise.all with this argument resolve function returning a non-object",
        body: function (index) {
            var _resolve = Promise.resolve;
            Promise.resolve = function() { return undefined; };
            
            var p = Promise.all([Promise.reject(42)]);
            p.catch(
                function(err) {
                    echo('Test #' + index + ' - Catch handler #1 called with err = ' + err);
                }
            );
            
            Promise.resolve = _resolve;
        }
    },
    {
        name: "Promise.all with this argument resolve function returning an object with no then function",
        body: function (index) {
            var _resolve = Promise.resolve;
            Promise.resolve = function() { return {}; };
            
            var p = Promise.all([Promise.reject(42)]);
            p.catch(
                function(err) {
                    echo('Test #' + index + ' - Catch handler #1 called with err = ' + err);
                }
            );
            
            Promise.resolve = _resolve;
        }
    },
    {
        name: "Promise.all with an object containing an iterator that throws",
        body: function (index) {
            var objectWithIterator = {
                [Symbol.iterator]: function() {
                    return {
                        next: function () { 
                            throw new TypeError('failure inside iterator');
                        }
                    };
                }
            };
            
            var p = Promise.all(objectWithIterator);
            p.catch(
                function(err) {
                    echo('Test #' + index + ' - Catch handler #1 called with err = ' + err);
                }
            );
        }
    },
    {
        name: "Promise.all still returns a rejected promise if anything throws while iterating, even if resolved promises are encountered",
        body: function (index) {
            var objectWithIterator = {
                [Symbol.iterator]: function() {
                    return {
                        i: 0,
                        next: function () { 
                            if (this.i > 2)
                            {
                                throw new TypeError('failure inside iterator');
                            }
                            
                            this.i++;
                            
                            return {
                                done: this.i == 5,
                                value: Promise.resolve('resolved promise completion #' + this.i)
                            };
                        }
                    };
                }
            };
            
            var p = Promise.all(objectWithIterator);
            p.then(
                function(result) {
                    echo('Test #' + index + ' - Success handler #1 called with result = ' + result);
                },
                function(err) {
                    echo('Test #' + index + ' - Error handler #1 called with err = ' + err);
                }
            );
        }
    },
    {
        name: "Promise.all fulfills with the same value as the first encountered rejected promise",
        body: function (index) {
            var promises = [
                new Promise(function() {}),
                Promise.resolve('first promise'),
                Promise.resolve('second promise'),
                Promise.reject('third promise')
            ];
            
            var p = Promise.all(promises);
            p.then(
                function(result) {
                    echo('Test #' + index + ' - Success handler #1 called with result = ' + result);
                },
                function(err) {
                    echo('Test #' + index + ' - Error handler #1 called with err = ' + err);
                }
            );
        }
    },
    {
        name: "Promise.all fulfills with the same value as the first encountered rejected promise (async promises)",
        body: function (index) {
            var promises = [
                new Promise(function() {}),
                getAsyncResolvePromise('Test #' + index + ' - ', 'p1'),
                getAsyncResolvePromise('Test #' + index + ' - ', 'p2'),
                getAsyncRejectPromise('Test #' + index + ' - ', 'p3')
            ];
            
            var p = Promise.all(promises);
            p.then(
                function(result) {
                    echo('Test #' + index + ' - Success handler #1 called with result = ' + result);
                },
                function(err) {
                    echo('Test #' + index + ' - Error handler #1 called with err = ' + err);
                }
            );
        }
    },
    {
        name: "Promise.all fulfills when all promises in iterable fulfill",
        body: function (index) {
            var promises = [
                getAsyncResolvePromise('Test #' + index + ' - ', 'p1'),
                getAsyncResolvePromise('Test #' + index + ' - ', 'p2'),
                getAsyncResolvePromise('Test #' + index + ' - ', 'p3')
            ];
            
            var p = Promise.all(promises);
            p.then(
                function(result) {
                    echo('Test #' + index + ' - Success handler #1 called with result = ' + result);
                },
                function(err) {
                    echo('Test #' + index + ' - Error handler #1 called with err = ' + err);
                }
            );
        }
    },
    {
        name: "Promise.all passes each element in the arguments to Promise.resolve",
        body: function (index) {
            var promises = [
                'success value 1',
                42,
                new TypeError('an error')
            ];
            
            var p = Promise.all(promises);
            p.then(
                function(result) {
                    echo('Test #' + index + ' - Success handler #1 called with result = ' + result);
                },
                function(err) {
                    echo('Test #' + index + ' - Error handler #1 called with err = ' + err);
                }
            );
        }
    },
    {
        name: "Promise.all called with empty iterator, calls Promise.resolve synchronously and passes abrupt completion to reject handler",
        body: function (index) {
            function FakePromise(fn) {
              function resolve() { echo(`Test #${index} - resolve called`); throw new Error('oops'); }
              function reject(e) { echo(`Test #${index} - reject called: ${e.message}`) }
              fn(resolve, reject);
              this.then = function(onResolve, onReject) {};
            }

            FakePromise.resolve = function() {};
            Promise.all.call(FakePromise, []);
        }
    },
    {
        name: "Promise.resolve called with a thenable calls then on the thenable",
        body: function (index) {
            var thenable = {
                then: function(resolve, reject) {
                    echo('Test #' + index + ' - Promise.resolve calls thenable.then');
                    
                    Promise.resolve('nested Promise.resolve call').then(
                        function(result) {
                            echo('Test #' + index + ' - Promise.resolve call nested within thenable.then = ' + result);
                        }
                    );
                }
            };
            
            var promise = Promise.resolve(thenable);
        }
    },
    {
        name: "Calling promise resolve function with thenable should call thenable.then",
        body: function (index) {
            var p = new Promise(function(res) {
                res({ then: function(resolve, reject) {
                    echo('Test #' + index + ' - thenable.then resolve = ' + (typeof resolve) + ' reject = ' + (typeof reject));
                }});
            });
        }
    },
    {
        name: "Promise.all doesn't call then for rejected promises",
        body: function(index) {
              Promise.all([Promise.reject('expected1')]).then(
                    result => echo(`Test #${index} - Success handler #1 called with result = ${result}`)
                ).catch(
                    err => echo(`Test #${index} - Catch handler #1 called with err = ${err}`)
                );
              Promise.all([Promise.reject('expected2'), Promise.resolve('unexpected1')]).then(
                    result => echo(`Test #${index} - Success handler #2 called with result = ${result}`)
                ).catch(
                    err => echo(`Test #${index} - Catch handler #2 called with err = ${err}`)
                );
              Promise.all([Promise.resolve('unexpected2'), Promise.reject('expected3')]).then(
                    result => echo(`Test #${index} - Success handler #3 called with result = ${result}`)
                ).catch(
                    err => echo(`Test #${index} - Catch handler #3 called with err = ${err}`)
                );
        }
    },
    {
        name: "Promise.all with iterator that returns no items",
        body: function(index) {
            var promises = [];
            
            var p = Promise.all(promises);
            p.then(v => {
                echo(`Test #${index} - Success handler #1 called with result = '${v}' (length = ${v.length}) (isArray = ${Array.isArray(v)})`);
            }).catch(err => {
                echo(`Test #${index} - Catch handler called with err = ${err}`);
            });
        }
    },
    {
        name: "Simple tampering of Promise.all promise changes resolved result value",
        body: function(index) {
            var promises = [tamper(Promise.resolve('success'), 'tampered', true)];
            
            Promise.all(promises).then(result => { 
                echo(`Test #${index} - Success handler called with result = '${result}' (length = ${result.length}) (isArray = ${Array.isArray(result)})`);
            }).catch(err => {
                echo(`Test #${index} - Catch handler called with err = ${err}`);
            });
        }
    },
    {
        name: "Promise.all - can't prevent remaining elements counter from reaching zero",
        body: function (index) {
            var promises = [tamper(Promise.resolve('success'))];

            Promise.all(promises).then(result => { 
                echo(`Test #${index} - Success handler called with result = '${result}' (length = ${result.length}) (isArray = ${Array.isArray(result)})`);
            }).catch(err => {
                echo(`Test #${index} - Catch handler called with err = ${err}`);
            });
        }
    },
    {
        name: "Promise from Promise.all never resolved before arguments",
        body: function (index) {
            var promises = [
                Promise.resolve(0),
                tamper(Promise.resolve(1)),
                Promise.resolve(2).then(result => { 
                    echo(`Test #${index} - Success handler #1a called with result = '${result}' (isArray = ${Array.isArray(result)}) (fulfillCalled = ${fulfillCalled})`);
                    return 3;
                }).then(result => { 
                    echo(`Test #${index} - Success handler #1b called with result = '${result}' (isArray = ${Array.isArray(result)}) (fulfillCalled = ${fulfillCalled})`);
                    return 4;
                }).catch(err => {
                    echo(`Test #${index} - Catch handler #1 called with err = ${err}`);
                })
            ];

            let fulfillCalled = false;
            
            Promise.all(promises).then(result => {
                fulfillCalled = true;
                echo(`Test #${index} - Success handler #2 called with result = '${result}' (length = ${result.length}) (isArray = ${Array.isArray(result)}) (fulfillCalled = ${fulfillCalled})`);
            }).catch((err) => {
                echo(`Test #${index} - Catch handler #2 called with err = ${err}`);
            });
        }
    },
    {
        name: "Promise from Promise.all never resolved if rejected promise in arguments",
        body: function (index) {
            var promises = [
                Promise.resolve(0),
                tamper(Promise.resolve(1)),
                Promise.reject(2)
            ];

            Promise.all(promises).then(result => {
                echo(`Test #${index} - Success handler #1 called with result = '${result}' (length = ${result.length}) (isArray = ${Array.isArray(result)})`);
            }, err => {
                echo(`Test #${index} - Error handler #1 called with err = ${err}`);
            }).catch(err => {
                echo(`Test #${index} - Catch handler #1 called with err = ${err}`);
            });
        }
    },
    {
        name: "Promise executor resolves with the first call resolve function",
        body: function (index) {
            var p = new Promise(function(resolve,reject) {
                resolve('success');
                resolve('failure');
            });
            p.then(
                (res) => { echo(`Test #${index} - Success handler #1 called with res = '${res}'`); },
                (err) => { echo(`Test #${index} - Error handler #1 called with err = '${err}'`); }
            );
        }
    },
    {
        name: "Promise executor rejects with the first call reject function",
        body: function (index) {
            var p = new Promise(function(resolve,reject) {
                reject('success');
                reject('failure');
            });
            p.then(
                (res) => { echo(`Test #${index} - Success handler #1 called with res = '${res}'`); },
                (err) => { echo(`Test #${index} - Error handler #1 called with err = '${err}'`); }
            );
        }
    },
    {
        name: "Promise executor resolves/rejects with the first call to either function",
        body: function (index) {
            var p = new Promise(function(resolve,reject) {
                resolve('success');
                reject('failure');
            });
            p.then(
                (res) => { echo(`Test #${index} - Success handler #1 called with res = '${res}'`); },
                (err) => { echo(`Test #${index} - Error handler #1 called with err = '${err}'`); }
            );
        }
    },
    {
        name: "Promise executor rejects/resolves with the first call to either function",
        body: function (index) {
            var p = new Promise(function(resolve,reject) {
                reject('success');
                resolve('failure');
            });
            p.then(
                (res) => { echo(`Test #${index} - Success handler #1 called with res = '${res}'`); },
                (err) => { echo(`Test #${index} - Error handler #1 called with err = '${err}'`); }
            );
        }
    },
    {
        name: "Promise executor rejects/resolves/rejects with the first call to either function",
        body: function (index) {
            var p = new Promise(function(resolve,reject) {
                reject('success');
                resolve('failure');
                reject('failure');
            });
            p.then(
                (res) => { echo(`Test #${index} - Success handler #1 called with res = '${res}'`); },
                (err) => { echo(`Test #${index} - Error handler #1 called with err = '${err}'`); }
            );
        }
    },
    {
        name: "Promise executor resolves/rejects/resolves with the first call to either function",
        body: function (index) {
            var p = new Promise(function(resolve,reject) {
                resolve('success');
                reject('failure');
                resolve('failure');
            });
            p.then(
                (res) => { echo(`Test #${index} - Success handler #1 called with res = '${res}'`); },
                (err) => { echo(`Test #${index} - Error handler #1 called with err = '${err}'`); }
            );
        }
    },
    {
        name: "Promise.prototype.finally - called for resolved promise",
        body: function (index) {
            var p = Promise.resolve("failure");
            p.finally((arg) => { if(arg == "failure") { echo(`Test #${index} - Failed finally handler called with incorrect parameter = '${arg}'`); }
                                        else {echo(`Test #${index} - Success finally handler called for resolved promise without value`); } } );
        }
    },
    {
        name: "Promise.prototype.finally - called for rejected promise",
        body: function (index) {
            var p = Promise.reject("failure");
            p.finally((arg) => { if(arg == "failure") { echo(`Test #${index} - Failed finally handler called with incorrect parameter = '${arg}'`); }
                                        else { echo(`Test #${index} - Success finally handler called for rejected promise without value`); } } );
        }
    },
    {
        name: "Promise.prototype.finally passes through result for Reject",
        body: function (index) {
            var p = Promise.reject("Result");
            var final = p.finally((arg) => { return "failure" } );
            final.then((e) => { echo(`Test #${index} - Failed - wrong status passed through finally`); },
                        (e) => { if(e == "Result") { echo(`Test #${index} - Success - Rejected status and value passed through finally`); }
                                    else { echo(`Test #${index} - Failed - wrong value passed through finally`); }});
        }
    },
    {
        name: "Promise.prototype.finally passes through result for Resolve",
        body: function (index) {
            var p = Promise.resolve("Result");
            var final = p.finally((arg) => { return "failure" } );
            final.then((e) => { if(e == "Result") { echo(`Test #${index} - Success - Resolved status and value passed through finally`); }
                                    else { echo(`Test #${index} - Failed - wrong value passed through finally`); }},
                                    (e) => { echo(`Test #${index} - Failed - wrong status passed through finally`); });
        }
    },
    {
        name: "Promise.prototype.finally passes through result for Reject with not callable argument",
        body: function (index) {
            var p = Promise.reject("Result");
            var final = p.finally("not callable");
            final.then((e) => { echo(`Test #${index} - Failed - wrong status passed through finally`); },
                        (e) => { if(e == "Result") { echo(`Test #${index} - Success - Rejected status and value passed through finally with not callable argument`); }
                                    else { echo(`Test #${index} - Failed - wrong value passed through finally`); }});
        }
    },
    {
        name: "Promise.prototype.finally passes through result for Resolve with not callable argument",
        body: function (index) {
            var p = Promise.resolve("Result");
            var final = p.finally("not callable");
            final.then((e) => { if(e == "Result") { echo(`Test #${index} - Success - Resolved status and value passed through finally with not callable argument`); }
                                    else { echo(`Test #${index} - Failed - wrong value passed through finally`); }},
                                    (e) => { echo(`Test #${index} - Failed - wrong status passed through finally`); });
        }
    },
    {
        name: "Promise.prototype.finally throws own rejection after a resolved promise",
        body: function (index) {
            var p = Promise.resolve("Result");
            var final = p.finally(()=>{throw "own rejection";});
            final.then((e) => { (e) => echo(`Test #${index} - Failed - wrong status passed through finally`); },
                        (e) => { if(e == "own rejection") { echo(`Test #${index} - Success - own rejection passed through finally`); }
                            else {echo(`Test #${index} - Failed - wrong result ${e} passed through finally`); } } );
        }
    },
    {
        name: "Promise.prototype.finally throws own rejection after a rejected promise",
        body: function (index) {
            var p = Promise.reject("Result");
            var final = p.finally(()=>{throw "own rejection";});
            final.then((e) => { (e) => echo(`Test #${index} - Failed - wrong status passed through finally`); },
                        (e) => { if(e == "own rejection") { echo(`Test #${index} - Success - own rejection passed through finally`); }
                            else {echo(`Test #${index} - Failed - wrong result ${e} passed through finally`); } } );
        }
    },
    {
        name: "Ensure Multiple then handlers on a single promise are executed in correct order",
        body: function (index) {
            let val = -7
            let resolveFunc;
            const p = new Promise((resolve, reject) => {
                resolveFunc = resolve;
            });
            p.then(() => {
                val = val * 3;
            });
            p.then(() => {
                val = val + 21
            });
            p.then(() => {
                echo('Test #' + index + ' - val is ' + val + '(Expect 0)');
            });
            resolveFunc();
        }
    },
    {
        name: "Promise.allSettled settles when all promises in iterable settle",
        body: function (index) {
            var iterable = [getAsyncResolvePromise('Test #' + index + ' - ', 'p1'),
                            Promise.resolve('p2'),
                            Promise.reject('p3'),
                            getAsyncRejectPromise('Test #' + index + ' - ', 'p4'),];

            Promise.allSettled(iterable).then(
                v => echo(`Test #${index} - Success - ${JSON.stringify(v)}`),
                e => echo(`Test #${index} - Failed - ${JSON.stringify(e)}`));
        }
    },
    {
        name: "Promise.allSettled settles even if all promises reject",
        body: function (index) {
            var iterable = [getAsyncRejectPromise('Test #' + index + ' - ', 'p1'),
                            Promise.reject('p2'),
                            Promise.reject('p3')];

            Promise.allSettled(iterable).then(
                v => echo(`Test #${index} - Success - ${JSON.stringify(v)}`),
                e => echo(`Test #${index} - Failed - ${JSON.stringify(e)}`));
        }
    },
    {
        name: "Promise.allSettled settles immediately with an empty iterator",
        body: function (index) {
            var iterable = [];

            Promise.allSettled(iterable).then(
                v => echo(`Test #${index} - Success - ${JSON.stringify(v)}`),
                e => echo(`Test #${index} - Failed - ${JSON.stringify(e)}`));
        }
    },
    {
        name: "Promise.allSettled doesn't settle if some promises don't settle",
        body: function (index) {
            var iterable = [Promise.resolve('p1'), new Promise(()=>{})];

            Promise.allSettled(iterable).then(
                v => echo(`Test #${index} - Success - ${JSON.stringify(v)}`),
                e => echo(`Test #${index} - Failed - ${JSON.stringify(e)}`));
        }
    },
    {
        name: "Promise.allSettled rejects immediately with an iterator that throws",
        body: function (index) {
            var objectWithIterator = {
                [Symbol.iterator]: function() {
                    return {
                        i: 0,
                        next: function () { 
                            if (this.i > 2)
                            {
                                throw new TypeError('failure inside iterator');
                            }

                            this.i++;

                            return {
                                done: this.i == 5,
                                value: getAsyncResolvePromise('Test #' + index + ' - ', 'p' + this.i)
                            };
                        }
                    };
                }
            };

            Promise.allSettled(objectWithIterator).then(
                v => echo(`Test #${index} - Success - ${JSON.stringify(v)}`),
                e => echo(`Test #${index} - Failed - ${JSON.stringify(e)}`));
        }
    },
    {
        name: "Promise.allSettled resolve and reject functions cannot be called multiple times",
        body: function(index) {
            let oldThen = Promise.prototype.then;

            try {
                var resolveFunc;
                var rejectFunc;

                Promise.prototype.then = function(resolve, reject) {
                    console.log(`Test #${index} - Temp then handler called from Promise.allSettled`);

                    // Stash resolve functions
                    resolveFunc = resolve;
                    rejectFunc = reject;
                    // Reset Promise#then
                    Promise.prototype.then = oldThen;
                    // Call builtin Promise#then
                    Promise.prototype.then.call(this, resolve, reject);
                }

                Promise.allSettled([getAsyncResolvePromise('Test #' + index + ' - ', 'p1')]).then(
                    v => {
                        console.log(`Test #${index} - Success: ${JSON.stringify(v)}`);
                        // Call the stashed resolve function a second time.
                        // It is a wrapper (defined in getAsyncResolvePromise) and will log something
                        // but it does not trigger allSettled to fire.
                        resolveFunc('p2');
                        rejectFunc('e2');
                    },
                    e => console.log(`Test #${index} - Error: ${e}`)
                );
            } finally {
                // Reset Promise#then in case of failure
                Promise.prototype.then = oldThen;
            }
        }
    },
    {
        name: "Promise.allSettled passes all elements of iterable to Promise.resolve",
        body: function (index) {
            var iterable = ['p1', 'p2'];

            Promise.allSettled(iterable).then(
                v => echo(`Test #${index} - Success - ${JSON.stringify(v)}`),
                e => echo(`Test #${index} - Failed - ${JSON.stringify(e)}`));
        }
    },
    {
        name: "Promise.allSettled called with empty iterator, calls Promise.resolve synchronously and passes abrupt completion to reject handler",
        body: function (index) {
            function FakePromise(fn) {
              function resolve() { echo(`Test #${index} - resolve called`); throw new Error('oops'); }
              function reject(e) { echo(`Test #${index} - reject called: ${e.message}`) }
              fn(resolve, reject);
              this.then = function(onResolve, onReject) {};
            }

            FakePromise.resolve = function() {};
            Promise.allSettled.call(FakePromise, []);
        }
    },
    {
        name: "Promise.allSettled gets the constructor's resolve function only once",
        body: function(index) {
            function FakePromise(fn) {
                fn(function() {}, function() {});
                this.then = function(onResolve, onReject) {};
            }

            Object.defineProperty(FakePromise, 'resolve', {
                get: function() {
                    echo(`Test #${index} - get constructor resolve`);
                    return function(x) {
                        echo(`Test #${index} - constructor resolve called`);
                        return Promise.resolve(x);
                    };
                }
            });

            Promise.allSettled.call(FakePromise, [1, 2]);
        }
    },
    {
        name: "Promise.all gets the constructor's resolve function only once",
        body: function(index) {
            function FakePromise(fn) {
                fn(function() {}, function() {});
                this.then = function(onResolve, onReject) {};
            }

            Object.defineProperty(FakePromise, 'resolve', {
                get: function() {
                    echo(`Test #${index} - get constructor resolve`);
                    return function(x) {
                        echo(`Test #${index} - constructor resolve called`);
                        return Promise.resolve(x);
                    };
                }
            });

            Promise.all.call(FakePromise, [1, 2]);
        }
    },
    {
        name: "Promise.race gets the constructor's resolve function only once",
        body: function(index) {
            function FakePromise(fn) {
                fn(function() {}, function() {});
                this.then = function(onResolve, onReject) {};
            }

            Object.defineProperty(FakePromise, 'resolve', {
                get: function() {
                    echo(`Test #${index} - get constructor resolve`);
                    return function(x) {
                        echo(`Test #${index} - constructor resolve called`);
                        return Promise.resolve(x);
                    };
                }
            });

            Promise.race.call(FakePromise, [1, 2]);
        }
    },
    {
        name: "Promise.any gets the constructor's resolve function only once",
        body: function(index) {
            function FakePromise(fn) {
                fn(function() {}, function() {});
                this.then = function(onResolve, onReject) {};
            }
            FakePromise.reject = Promise.reject;

            Object.defineProperty(FakePromise, 'resolve', {
                get: function() {
                    echo(`Test #${index} - get constructor resolve`);
                    return function(x) {
                        echo(`Test #${index} - constructor resolve called`);
                        return Promise.resolve(x);
                    };
                }
            });

            Promise.any.call(FakePromise, [
                FakePromise.reject(1),
                FakePromise.reject(2)
            ]);
        }
    },
    {
        name: "Promise.any with an object containing a non-function iterator property",
        body: function (index) {
            var objectWithNonObjectIterator = {
                [Symbol.iterator]: 123
            };
            
            var p = Promise.any(objectWithNonObjectIterator);
            p.catch(
                function(err) {
                    echo('Test #' + index + ' - Catch handler #1 called with err = ' + err);
                    echo('Test #' + index + ' - Catch handler #1 called with err.message = ' + err.message);
                }
            );
        }
    },
    {
        name: "Promise.any with this argument missing the resolve function",
        body: function (index) {
            var _resolve = Promise.resolve;
            Promise.resolve = undefined;
            
            var p = Promise.any([Promise.reject(42)]);
            p.catch(
                function(err) {
                    echo('Test #' + index + ' - Catch handler #1 called with err = ' + err);
                    echo('Test #' + index + ' - Catch handler #1 called with err.message = ' + err.message);
                }
            );
            
            Promise.resolve = _resolve;
        }
    },
    {
        name: "Promise.any with this argument resolve function returning a non-object",
        body: function (index) {
            var _resolve = Promise.resolve;
            Promise.resolve = function() { return undefined; };
            
            var p = Promise.any([Promise.reject(42)]);
            p.catch(
                function(err) {
                    echo('Test #' + index + ' - Catch handler #1 called with err = ' + err);
                    echo('Test #' + index + ' - Catch handler #1 called with err.message = ' + err.message);
                }
            );
            
            Promise.resolve = _resolve;
        }
    },
    {
        name: "Promise.any with this argument resolve function returning an object with no then function",
        body: function (index) {
            var _resolve = Promise.resolve;
            Promise.resolve = function() { return {}; };
            
            var p = Promise.any([Promise.reject(42)]);
            p.catch(
                function(err) {
                    echo('Test #' + index + ' - Catch handler #1 called with err = ' + err);
                    echo('Test #' + index + ' - Catch handler #1 called with err.message = ' + err.message);
                }
            );
            
            Promise.resolve = _resolve;
        }
    },
    {
        name: "Promise.any with an object containing an iterator that throws",
        body: function (index) {
            var objectWithIterator = {
                [Symbol.iterator]: function() {
                    return {
                        next: function () { 
                            throw new TypeError('failure inside iterator');
                        }
                    };
                }
            };
            
            var p = Promise.any(objectWithIterator);
            p.catch(
                function(err) {
                    echo('Test #' + index + ' - Catch handler #1 called with err = ' + err);
                    echo('Test #' + index + ' - Catch handler #1 called with err.message = ' + err.message);
                }
            );
        }
    },
    {
        name: "Promise.any still returns a rejected promise if anything throws while iterating, even if resolved promises are encountered",
        body: function (index) {
            var objectWithIterator = {
                [Symbol.iterator]: function() {
                    return {
                        i: 0,
                        next: function () { 
                            if (this.i > 2)
                            {
                                throw new TypeError('failure inside iterator');
                            }
                            
                            this.i++;
                            
                            return {
                                done: this.i == 5,
                                value: Promise.resolve('resolved promise completion #' + this.i)
                            };
                        }
                    };
                }
            };
            
            var p = Promise.any(objectWithIterator);
            p.then(
                function(result) {
                    echo('Test #' + index + ' - Success handler #1 called with result = ' + result);
                },
                function(err) {
                    echo('Test #' + index + ' - Error handler #1 called with err = ' + err);
                    echo('Test #' + index + ' - Error handler #1 called with err.message = ' + err.message);
                }
            );
        }
    },
    {
        name: "Promise.any fulfills with the same value as the first encountered resolved promise",
        body: function (index) {
            var promises = [
                new Promise(function() {}),
                Promise.resolve('first promise'),
                Promise.resolve('second promise'),
                Promise.reject('third promise')
            ];
            
            var p = Promise.any(promises);
            p.then(
                function(result) {
                    echo('Test #' + index + ' - Success handler #1 called with result = ' + result);
                },
                function(err) {
                    echo('Test #' + index + ' - Error handler #1 called with err = ' + err);
                    echo('Test #' + index + ' - Error handler #1 called with err.message = ' + err.message);
                }
            );
        }
    },
    {
        name: "Promise.any fulfills with the same value as the first encountered resolved promise (promises complete async)",
        body: function (index) {
            var promises = [
                new Promise(function() {}),
                getAsyncResolvePromise('Test #' + index + ' - ', 'p1'),
                getAsyncResolvePromise('Test #' + index + ' - ', 'p2'),
                getAsyncRejectPromise('Test #' + index + ' - ', 'p3')
            ];
            
            var p = Promise.any(promises);
            p.then(
                function(result) {
                    echo('Test #' + index + ' - Success handler #1 called with result = ' + result);
                },
                function(err) {
                    echo('Test #' + index + ' - Error handler #1 called with err = ' + err);
                    echo('Test #' + index + ' - Error handler #1 called with err.message = ' + err.message);
                }
            );
        }
    },
    {
        name: "Promise.any fulfills with the same value as the first encountered rejected promise (promises complete async)",
        body: function (index) {
            var promises = [
                new Promise(function() {}),
                getAsyncRejectPromise('Test #' + index + ' - ', 'p1'),
                getAsyncResolvePromise('Test #' + index + ' - ', 'p2'),
                getAsyncResolvePromise('Test #' + index + ' - ', 'p3')
            ];
            
            var p = Promise.any(promises);
            p.then(
                function(result) {
                    echo('Test #' + index + ' - Success handler #1 called with result = ' + result);
                },
                function(err) {
                    echo('Test #' + index + ' - Error handler #1 called with err = ' + err);
                    echo('Test #' + index + ' - Error handler #1 called with err.message = ' + err.message);
                }
            );
        }
    },
    {
        name: "Promise.any should wait until one resolve",
        body: function (index) {
            const list = [
                Promise.reject(1),
                getAsyncRejectPromise('Test #' + index + ' - ', 2),
                getAsyncResolvePromise('Test #' + index + ' - ', 3),
                getAsyncRejectPromise('Test #' + index + ' - ', 4),
                Promise.reject(5),
            ]

            Promise.any(list).then(
                function(result) {
                    echo('Test #' + index + ' - Success handler #1 called with result = ' + result);
                },
                function(err){
                    echo('Test #' + index + ' - Error handler #1 called with err = ' + err);
                    echo('Test #' + index + ' - Error handler #1 called with err.message = ' + JSON.stringify(err.message));
                    echo('Test #' + index + ' - Error handler #1 called with err.name = ' + err.name);
                    echo('Test #' + index + ' - Error handler #1 called with err.errors = ' + JSON.stringify(err.errors));
                }
            );
        }
    },
    {
        name: "Promise.any should wait until all reject",
        body: function (index) {
            const list = [
                Promise.reject(1),
                getAsyncRejectPromise('Test #' + index + ' - ', 2),
                getAsyncRejectPromise('Test #' + index + ' - ', 3),
                getAsyncRejectPromise('Test #' + index + ' - ', 4),
                Promise.reject(5),
            ]
            Promise.any(list).then(
                function(result) {
                    echo('Test #' + index + ' - Success handler #1 called with result = ' + result);
                },
                function(err){
                    echo('Test #' + index + ' - Error handler #1 called with err = ' + err);
                    echo('Test #' + index + ' - Error handler #1 called with err.message = ' + JSON.stringify(err.message));
                    echo('Test #' + index + ' - Error handler #1 called with err.name = ' + err.name);
                    echo('Test #' + index + ' - Error handler #1 called with err.errors = ' + JSON.stringify(err.errors));
                }
            );
        }
    },
    {
        name: "Promise.any should not call return",
        body: function (index) {
            function it() {
                return {
                    [Symbol.iterator]() {
                        echo(`Test #${index} - get iterator called`);
                        return this;
                    },
                    i: 2,
                    next() {
                        if (this.i > 0) {
                            let i = this.i--;
                            echo(`Test #${index} - iterator next called: ${i}`);
                            return { value: i, done: false }
                        } else {
                            echo(`Test #${index} - iterator next throw`);
                            throw new Error("BANG");
                        }
                    },
                    return() {
                        echo(`Test #${index} - iterator return called`);
                    }
                }
            }

            Promise.any(it()).then(
                function (result) {
                    echo('Test #' + index + ' - Success handler #1 called with result = ' + result);
                },
                function (err) {
                    echo('Test #' + index + ' - Error handler #1 called with err = ' + err);
                }
            );
        }
    },
    {
        name: "Promise.any should call return once",
        body: function (index) {
            function it() {
                return {
                    [Symbol.iterator]() {
                        echo(`Test #${index} - get iterator called`);
                        return this;
                    },
                    i: 2,
                    next() {
                        if (this.i > 0) {
                            let i = this.i--;
                            echo(`Test #${index} - iterator next called: ${i}`);
                            return { value: i, done: false }
                        } else {
                            echo(`Test #${index} - iterator next throw`);
                            throw new Error("BANG");
                        }
                    },
                    return() {
                        echo(`Test #${index} - iterator return called`);
                    }
                }
            }

            Promise.resolve = function () { throw new Error(); }
            Promise.any(it()).then(
                function (result) {
                    echo('Test #' + index + ' - Success handler #1 called with result = ' + result);
                },
                function (err) {
                    echo('Test #' + index + ' - Error handler #1 called with err = ' + err);
                }
            );
        }
    },
    {
        name: "Promise.any should throw TypeError if resolve not a function",
        body: function (index) {
            class foo extends Promise {
                static get resolve() {
                    echo('Test #' + index + ' - resolve getter called');
                    return 5;
                }
            }
            Promise.any.call(foo, [2, 3]).then(
                function(result) {
                    echo('Test #' + index + ' - Success handler #1 called with result = ' + result);
                },
                function(err) {
                    echo('Test #' + index + ' - Error handler #1 called with err = ' + err);
                }
            );
        }
    },
    {
        name: "Promise.any passes each element in it's argument to Promise.resolve",
        body: function (index) {
            var promises = [
                'first promise value',
                42,
                new TypeError('some error')
            ];
            
            var p = Promise.any(promises);
            p.then(
                function(result) {
                    echo('Test #' + index + ' - Success handler #1 called with result = ' + result);
                },
                function(err) {
                    echo('Test #' + index + ' - Error handler #1 called with err = ' + err);
                    echo('Test #' + index + ' - Error handler #1 called with err.message = ' + err.message);
                }
            );
        }
    },
    {
        name: "Promise.any should failure with empty list",
        body: function (index) {
            Promise.any([]).then(
                function(result) {
                    echo('Test #' + index + ' - Success handler #1 called with result = ' + result);
                },
                function(err){
                    echo('Test #' + index + ' - Error handler #1 called with err = ' + err);
                    echo('Test #' + index + ' - Error handler #1 called with err.errors = ' + JSON.stringify(err.errors));
                    echo('Test #' + index + ' - Error handler #1 called with err.message = ' + err.message);
                }
            )
        }
    },
    {
        name: "Promise.any should reject with aggregate error and errors",
        body: function (index) {
            function applyTest(list, idx) {
                Promise.any(list).then(
                    function(result) {
                        echo('Test #' + index + ' - Success handler #' + idx + ' called with result = ' + result);
                    },
                    function(err){
                        echo('Test #' + index + ' - Error handler #' + idx + ' called with err = ' + err);
                        echo('Test #' + index + ' - Error handler #' + idx + ' called with err.message = ' + JSON.stringify(err.message));
                        echo('Test #' + index + ' - Error handler #' + idx + ' called with err.name = ' + err.name);
                        echo('Test #' + index + ' - Error handler #' + idx + ' called with err.errors = ' + JSON.stringify(err.errors));
                    }
                );
            }

            applyTest([], 1)
            applyTest([Promise.reject(1)], 2)
            applyTest([Promise.reject(1), Promise.reject(2), Promise.reject(3)], 3)
        }
    }
];

var index = 1;

function runTest(test) {
    echo('Executing test #' + index + ' - ' + test.name);
    
    try {
        test.body(index);
    } catch(e) {
        echo('Caught exception: ' + e);
    }
    
    index++;
}

tests.forEach(runTest);
    
echo('\nCompletion Results:');

;__ce.end("Executing test #1 - Promise basic behavior\nTest #1 - Executor function called synchronously\nExecuting test #2 - Promise basic error behavior\nTest #2 - Executor function called synchronously\nExecuting test #3 - Promise with multiple then handlers\nExecuting test #4 - Promise with chained then handlers\nExecuting test #5 - Promise with a throwing executor function\nExecuting test #6 - Promise with a potential thenable that throws when getting the 'then' property\nExecuting test #7 - Promise with a potential thenable that throws when calling the 'then' function\nExecuting test #8 - Promise with a success handler that throws when called\nExecuting test #9 - Promise with an error handler that throws when called\nExecuting test #10 - Promise with an executor function that creates a self-resolution error\nExecuting test #11 - Promise basic catch behavior\nExecuting test #12 - Promise chained catch behavior\nExecuting test #13 - Promise then and catch interleaved\nExecuting test #14 - Promise identity function is used when no success handler is provided\nExecuting test #15 - Promise thrower function is used when no error handler is provided\nExecuting test #16 - Promise.resolve creates a fulfilled resolved promise\nExecuting test #17 - Promise.resolve called with a promise returns the same promise\nExecuting test #18 - Promise.reject creates a fulfilled rejected promise\nExecuting test #19 - Promise.reject called with a promise returns a promise for that promise\nExecuting test #20 - Promise.race with an object containing a non-function iterator property\nExecuting test #21 - Promise.race with this argument missing the resolve function\nExecuting test #22 - Promise.race with this argument resolve function returning a non-object\nExecuting test #23 - Promise.race with this argument resolve function returning an object with no then function\nExecuting test #24 - Promise.race with an object containing an iterator that throws\nExecuting test #25 - Promise.race still returns a rejected promise if anything throws while iterating, even if resolved promises are encountered\nExecuting test #26 - Promise.race fulfills with the same value as the first encountered resolved promise\nExecuting test #27 - Promise.race fulfills with the same value as the first encountered resolved promise (promises complete async)\nExecuting test #28 - Promise.race fulfills with the same value as the first encountered rejected promise (promises complete async)\nExecuting test #29 - Promise.race passes each element in it's argument to Promise.resolve\nExecuting test #30 - Promise.all with an object containing a non-function iterator property\nExecuting test #31 - Promise.all with this argument missing the resolve function\nExecuting test #32 - Promise.all with this argument resolve function returning a non-object\nExecuting test #33 - Promise.all with this argument resolve function returning an object with no then function\nExecuting test #34 - Promise.all with an object containing an iterator that throws\nExecuting test #35 - Promise.all still returns a rejected promise if anything throws while iterating, even if resolved promises are encountered\nExecuting test #36 - Promise.all fulfills with the same value as the first encountered rejected promise\nExecuting test #37 - Promise.all fulfills with the same value as the first encountered rejected promise (async promises)\nExecuting test #38 - Promise.all fulfills when all promises in iterable fulfill\nExecuting test #39 - Promise.all passes each element in the arguments to Promise.resolve\nExecuting test #40 - Promise.all called with empty iterator, calls Promise.resolve synchronously and passes abrupt completion to reject handler\nTest #40 - resolve called\nTest #40 - reject called: oops\nExecuting test #41 - Promise.resolve called with a thenable calls then on the thenable\nExecuting test #42 - Calling promise resolve function with thenable should call thenable.then\nExecuting test #43 - Promise.all doesn't call then for rejected promises\nExecuting test #44 - Promise.all with iterator that returns no items\nExecuting test #45 - Simple tampering of Promise.all promise changes resolved result value\nExecuting test #46 - Promise.all - can't prevent remaining elements counter from reaching zero\nExecuting test #47 - Promise from Promise.all never resolved before arguments\nExecuting test #48 - Promise from Promise.all never resolved if rejected promise in arguments\nExecuting test #49 - Promise executor resolves with the first call resolve function\nExecuting test #50 - Promise executor rejects with the first call reject function\nExecuting test #51 - Promise executor resolves/rejects with the first call to either function\nExecuting test #52 - Promise executor rejects/resolves with the first call to either function\nExecuting test #53 - Promise executor rejects/resolves/rejects with the first call to either function\nExecuting test #54 - Promise executor resolves/rejects/resolves with the first call to either function\nExecuting test #55 - Promise.prototype.finally - called for resolved promise\nExecuting test #56 - Promise.prototype.finally - called for rejected promise\nExecuting test #57 - Promise.prototype.finally passes through result for Reject\nExecuting test #58 - Promise.prototype.finally passes through result for Resolve\nExecuting test #59 - Promise.prototype.finally passes through result for Reject with not callable argument\nExecuting test #60 - Promise.prototype.finally passes through result for Resolve with not callable argument\nExecuting test #61 - Promise.prototype.finally throws own rejection after a resolved promise\nExecuting test #62 - Promise.prototype.finally throws own rejection after a rejected promise\nExecuting test #63 - Ensure Multiple then handlers on a single promise are executed in correct order\nExecuting test #64 - Promise.allSettled settles when all promises in iterable settle\nExecuting test #65 - Promise.allSettled settles even if all promises reject\nExecuting test #66 - Promise.allSettled settles immediately with an empty iterator\nExecuting test #67 - Promise.allSettled doesn't settle if some promises don't settle\nExecuting test #68 - Promise.allSettled rejects immediately with an iterator that throws\nExecuting test #69 - Promise.allSettled resolve and reject functions cannot be called multiple times\nTest #69 - Temp then handler called from Promise.allSettled\nExecuting test #70 - Promise.allSettled passes all elements of iterable to Promise.resolve\nExecuting test #71 - Promise.allSettled called with empty iterator, calls Promise.resolve synchronously and passes abrupt completion to reject handler\nTest #71 - resolve called\nTest #71 - reject called: oops\nExecuting test #72 - Promise.allSettled gets the constructor's resolve function only once\nTest #72 - get constructor resolve\nTest #72 - constructor resolve called\nTest #72 - constructor resolve called\nExecuting test #73 - Promise.all gets the constructor's resolve function only once\nTest #73 - get constructor resolve\nTest #73 - constructor resolve called\nTest #73 - constructor resolve called\nExecuting test #74 - Promise.race gets the constructor's resolve function only once\nTest #74 - get constructor resolve\nTest #74 - constructor resolve called\nTest #74 - constructor resolve called\nExecuting test #75 - Promise.any gets the constructor's resolve function only once\nTest #75 - get constructor resolve\nTest #75 - constructor resolve called\nTest #75 - constructor resolve called\nExecuting test #76 - Promise.any with an object containing a non-function iterator property\nExecuting test #77 - Promise.any with this argument missing the resolve function\nExecuting test #78 - Promise.any with this argument resolve function returning a non-object\nExecuting test #79 - Promise.any with this argument resolve function returning an object with no then function\nExecuting test #80 - Promise.any with an object containing an iterator that throws\nExecuting test #81 - Promise.any still returns a rejected promise if anything throws while iterating, even if resolved promises are encountered\nExecuting test #82 - Promise.any fulfills with the same value as the first encountered resolved promise\nExecuting test #83 - Promise.any fulfills with the same value as the first encountered resolved promise (promises complete async)\nExecuting test #84 - Promise.any fulfills with the same value as the first encountered rejected promise (promises complete async)\nExecuting test #85 - Promise.any should wait until one resolve\nExecuting test #86 - Promise.any should wait until all reject\nExecuting test #87 - Promise.any should not call return\nTest #87 - get iterator called\nTest #87 - iterator next called: 2\nTest #87 - iterator next called: 1\nTest #87 - iterator next throw\nExecuting test #88 - Promise.any should call return once\nTest #88 - get iterator called\nTest #88 - iterator next called: 2\nTest #88 - iterator return called\nExecuting test #89 - Promise.any should throw TypeError if resolve not a function\nTest #89 - resolve getter called\nExecuting test #90 - Promise.any passes each element in it's argument to Promise.resolve\nExecuting test #91 - Promise.any should failure with empty list\nExecuting test #92 - Promise.any should reject with aggregate error and errors\n\nCompletion Results:\nTest #1 - Success handler called with result = basic:success\nTest #2 - Error handler called with err = basic:error\nTest #3 - Success handler #1 called with result = multithen:success\nTest #3 - Success handler #2 called with result = multithen:success\nTest #3 - Success handler #3 called with result = multithen:success\nTest #4 - Success handler #1 called with result = chain:success1\nTest #5 - Error handler called with err = basic:throw\nTest #6 - Success handler #1 called with result = thenable.get:unused\nTest #7 - Success handler #1 called with result = thenable.call:unused\nTest #8 - Success handler #1 called with result = success.throw:unused\nTest #9 - Error handler #1 called with err = error.throw:unused\nTest #11 - Catch handler called with err = error\nTest #12 - Catch handler #1 called with err = error1\nTest #13 - Catch handler #1 called with err = error1\nTest #16 - Success handler #1 called with result = resolved promise result\nTest #18 - Catch handler #1 called with err = rejected promise result\nTest #20 - Catch handler #1 called with err = TypeError: Function expected\nTest #21 - Catch handler #1 called with err = TypeError: Function expected\nTest #22 - Catch handler #1 called with err = TypeError: Object expected\nTest #23 - Catch handler #1 called with err = TypeError: Function expected\nTest #24 - Catch handler #1 called with err = TypeError: failure inside iterator\nTest #25 - Error handler #1 called with err = TypeError: failure inside iterator\nTest #30 - Catch handler #1 called with err = TypeError: Function expected\nTest #31 - Catch handler #1 called with err = TypeError: Function expected\nTest #32 - Catch handler #1 called with err = TypeError: Object expected\nTest #33 - Catch handler #1 called with err = TypeError: Function expected\nTest #34 - Catch handler #1 called with err = TypeError: failure inside iterator\nTest #35 - Error handler #1 called with err = TypeError: failure inside iterator\nTest #41 - Promise.resolve calls thenable.then\nTest #42 - thenable.then resolve = function reject = function\nTest #44 - Success handler #1 called with result = '' (length = 0) (isArray = true)\nTest #45 - Success handler called with result = 'tampered' (length = 1) (isArray = true)\nTest #46 - Success handler called with result = '' (length = 1) (isArray = true)\nTest #47 - Success handler #1a called with result = '2' (isArray = false) (fulfillCalled = false)\nTest #49 - Success handler #1 called with res = 'success'\nTest #50 - Error handler #1 called with err = 'success'\nTest #51 - Success handler #1 called with res = 'success'\nTest #52 - Error handler #1 called with err = 'success'\nTest #53 - Error handler #1 called with err = 'success'\nTest #54 - Success handler #1 called with res = 'success'\nTest #55 - Success finally handler called for resolved promise without value\nTest #56 - Success finally handler called for rejected promise without value\nTest #63 - val is 0(Expect 0)\nTest #66 - Success - []\nTest #68 - Failed - {}\nTest #76 - Catch handler #1 called with err = TypeError: Function expected\nTest #76 - Catch handler #1 called with err.message = Function expected\nTest #77 - Catch handler #1 called with err = TypeError: Function expected\nTest #77 - Catch handler #1 called with err.message = Function expected\nTest #78 - Catch handler #1 called with err = TypeError: Object expected\nTest #78 - Catch handler #1 called with err.message = Object expected\nTest #79 - Catch handler #1 called with err = TypeError: Function expected\nTest #79 - Catch handler #1 called with err.message = Function expected\nTest #80 - Catch handler #1 called with err = TypeError: failure inside iterator\nTest #80 - Catch handler #1 called with err.message = failure inside iterator\nTest #81 - Error handler #1 called with err = TypeError: failure inside iterator\nTest #81 - Error handler #1 called with err.message = failure inside iterator\nTest #87 - Error handler #1 called with err = Error: BANG\nTest #88 - Error handler #1 called with err = Error\nTest #89 - Error handler #1 called with err = TypeError: Function expected\nTest #90 - Error handler #1 called with err = Error\nTest #90 - Error handler #1 called with err.message = \nTest #91 - Error handler #1 called with err = AggregateError: Promise.any all promises rejected.\nTest #91 - Error handler #1 called with err.errors = []\nTest #91 - Error handler #1 called with err.message = Promise.any all promises rejected.\nTest #92 - Error handler #1 called with err = AggregateError: Promise.any all promises rejected.\nTest #92 - Error handler #1 called with err.message = \"Promise.any all promises rejected.\"\nTest #92 - Error handler #1 called with err.name = AggregateError\nTest #92 - Error handler #1 called with err.errors = []\nTest #92 - Error handler #2 called with err = Error\nTest #92 - Error handler #2 called with err.message = \"\"\nTest #92 - Error handler #2 called with err.name = Error\nTest #92 - Error handler #2 called with err.errors = undefined\nTest #92 - Error handler #3 called with err = Error\nTest #92 - Error handler #3 called with err.message = \"\"\nTest #92 - Error handler #3 called with err.name = Error\nTest #92 - Error handler #3 called with err.errors = undefined\nTest #6 - Error handler #2 called with err = thenable.get:error!\nTest #8 - Error handler #2 called with err = success.throw:error\nTest #9 - Error handler #2 called with err = error.throw:error\nTest #10 - Error handler called with err = TypeError: Object used to resolve a promise creates a circular resolution\nTest #12 - Catch handler #2 called with err = error2\nTest #13 - Success handler #1 called with result = ok\nTest #14 - Success handler #1 called with result = success\nTest #26 - Success handler #1 called with result = first promise\nTest #27 - p1 success: p1\nTest #27 - p2 success: p2\nTest #27 - p3 failure: p3\nTest #28 - p1 failure: p1\nTest #28 - p2 success: p2\nTest #28 - p3 success: p3\nTest #29 - Success handler #1 called with result = first promise value\nTest #36 - Error handler #1 called with err = third promise\nTest #37 - p1 success: p1\nTest #37 - p2 success: p2\nTest #37 - p3 failure: p3\nTest #38 - p1 success: p1\nTest #38 - p2 success: p2\nTest #38 - p3 success: p3\nTest #39 - Success handler #1 called with result = success value 1,42,TypeError: an error\nTest #47 - Success handler #1b called with result = '3' (isArray = false) (fulfillCalled = false)\nTest #48 - Error handler #1 called with err = 2\nTest #59 - Success - Rejected status and value passed through finally with not callable argument\nTest #60 - Success - Resolved status and value passed through finally with not callable argument\nTest #61 - Success - own rejection passed through finally\nTest #62 - Success - own rejection passed through finally\nTest #64 - p1 success: p1\nTest #64 - p4 failure: p4\nTest #65 - p1 failure: p1\nTest #68 - p1 success: p1\nTest #68 - p2 success: p2\nTest #68 - p3 success: p3\nTest #69 - p1 success: p1\nTest #70 - Success - [{\"status\":\"fulfilled\",\"value\":\"p1\"},{\"status\":\"fulfilled\",\"value\":\"p2\"}]\nTest #82 - Success handler #1 called with result = first promise\nTest #83 - p1 success: p1\nTest #83 - p2 success: p2\nTest #83 - p3 failure: p3\nTest #84 - p1 failure: p1\nTest #84 - p2 success: p2\nTest #84 - p3 success: p3\nTest #85 - 2 failure: 2\nTest #85 - 3 success: 3\nTest #85 - 4 failure: 4\nTest #86 - 2 failure: 2\nTest #86 - 3 failure: 3\nTest #86 - 4 failure: 4\nTest #7 - Error handler #2 called with err = thenable.call:error!\nTest #13 - Catch handler #2 called with err = error2\nTest #15 - Catch handler #1 called with err = failure\nTest #27 - Success handler #1 called with result = p1\nTest #28 - Error handler #1 called with err = p1\nTest #37 - Error handler #1 called with err = p3\nTest #38 - Success handler #1 called with result = p1,p2,p3\nTest #43 - Catch handler #1 called with err = expected1\nTest #43 - Catch handler #2 called with err = expected2\nTest #43 - Catch handler #3 called with err = expected3\nTest #64 - Success - [{\"status\":\"fulfilled\",\"value\":\"p1\"},{\"status\":\"fulfilled\",\"value\":\"p2\"},{\"status\":\"rejected\",\"reason\":\"p3\"},{\"status\":\"rejected\",\"reason\":\"p4\"}]\nTest #65 - Success - [{\"status\":\"rejected\",\"reason\":\"p1\"},{\"status\":\"rejected\",\"reason\":\"p2\"},{\"status\":\"rejected\",\"reason\":\"p3\"}]\nTest #69 - Success: [{\"status\":\"fulfilled\",\"value\":\"p1\"}]\nTest #69 - p1 success: p2\nTest #69 - p1 failure: e2\nTest #83 - Success handler #1 called with result = p1\nTest #84 - Success handler #1 called with result = p2\nTest #85 - Success handler #1 called with result = 3\nTest #86 - Error handler #1 called with err = AggregateError: Promise.any all promises rejected.\nTest #86 - Error handler #1 called with err.message = \"Promise.any all promises rejected.\"\nTest #86 - Error handler #1 called with err.name = AggregateError\nTest #86 - Error handler #1 called with err.errors = [1,2,3,4,5]\nTest #4 - Success handler #2 called with result = chain:success2\nTest #57 - Success - Rejected status and value passed through finally\nTest #58 - Success - Resolved status and value passed through finally\nTest #47 - Success handler #2 called with result = '0,,4' (length = 3) (isArray = true) (fulfillCalled = true)\n", $DONE);
