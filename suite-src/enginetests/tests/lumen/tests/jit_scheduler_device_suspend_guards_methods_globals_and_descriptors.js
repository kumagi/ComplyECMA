/*---
description: lumen tests::jit_scheduler_device_suspend_guards_methods_globals_and_descriptors
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("ReferenceError", function () {



        for (var i = 0; i < 110; i++) runRichards();

        var originalRun = DeviceTask.prototype.run, runHits = 0;
        DeviceTask.prototype.run = function(packet) {
          runHits++;
          return originalRun.call(this, packet);
        };
        runRichards();
        DeviceTask.prototype.run = originalRun;

        var originalSuspend = Scheduler.prototype.suspendCurrent, suspendHits = 0;
        Scheduler.prototype.suspendCurrent = function() {
          suspendHits++;
          return originalSuspend.call(this);
        };
        runRichards();
        Scheduler.prototype.suspendCurrent = originalSuspend;

        var originalMark = TaskControlBlock.prototype.markAsSuspended, markHits = 0;
        TaskControlBlock.prototype.markAsSuspended = function() {
          markHits++;
          return originalMark.call(this);
        };
        runRichards();
        TaskControlBlock.prototype.markAsSuspended = originalMark;

        function oneDevice() {
          var scheduler = new Scheduler();
          var device = new DeviceTask(scheduler);
          var tcb = new TaskControlBlock(null, ID_DEVICE_A, 1, null, device);
          tcb.state = STATE_RUNNING;
          scheduler.list = tcb;
          return [scheduler, device, tcb];
        }

        var oldSuspended = STATE_SUSPENDED;
        STATE_SUSPENDED = 8;
        var globalCase = oneDevice();
        globalCase[0].schedule();
        var globalState = globalCase[2].state;
        STATE_SUSPENDED = oldSuspended;

        var v1Case = oneDevice(), v1 = null, v1Gets = 0, v1Sets = 0;
        Object.defineProperty(v1Case[1], 'v1', {
          get: function() { v1Gets++; return v1; },
          set: function(x) { v1Sets++; v1 = x; },
          configurable: true
        });
        v1Case[0].schedule();

        var currentCase = oneDevice(), current = currentCase[0].currentTcb;
        var currentGets = 0, currentSets = 0;
        Object.defineProperty(currentCase[0], 'currentTcb', {
          get: function() { currentGets++; return current; },
          set: function(x) { currentSets++; current = x; },
          configurable: true
        });
        currentCase[0].schedule();

        var stateCase = oneDevice(), state = STATE_RUNNING, stateGets = 0, stateSets = 0;
        Object.defineProperty(stateCase[2], 'state', {
          get: function() { stateGets++; return state; },
          set: function(x) { stateSets++; state = x; },
          configurable: true
        });
        stateCase[0].schedule();

        [runHits, suspendHits, markHits, globalState,
         v1Gets, v1Sets, v1Case[2].state,
         currentGets > 0, currentSets > 0, current === null,
         stateGets, stateSets, state].join('|')
        
});

;__ce.end(undefined);
