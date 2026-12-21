/*---
description: lumen tests::jit_scheduler_trusted_session_rechecks_globals_and_state_after_user_code
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("ReferenceError", function () {



        for (var i = 0; i < 110; i++) runRichards();
        function check(value, message) {
          if (!value) throw 'scheduler trusted session: ' + message;
        }

        // The trusted constants are observations from the current schedule() call, not compile-
        // time constants. Changing them before entry must reject the native session before it
        // commits anything, and ordinary execution must consume the packet with the new values.
        var beforePacket = {link: null, id: 71};
        var beforeSeen = null;
        var beforeTcb = new TaskControlBlock(null, ID_WORKER, 1, beforePacket, {
          run: function(packet) { beforeSeen = packet; return null; }
        });
        STATE_SUSPENDED_RUNNABLE = 8;
        STATE_RUNNING = 16;
        STATE_RUNNABLE = 17;
        beforeTcb.state = STATE_SUSPENDED_RUNNABLE;
        var beforeScheduler = new Scheduler();
        beforeScheduler.list = beforeTcb;
        beforeScheduler.schedule();
        check(beforeSeen === beforePacket, 'pre-entry constants replay packet');
        check(beforeTcb.state === 16 && beforeScheduler.currentTcb === null,
              'pre-entry constants replay state');

        STATE_SUSPENDED_RUNNABLE = 3;
        STATE_RUNNING = 0;
        STATE_RUNNABLE = 1;

        // A generic task is arbitrary user code and must end the trusted session. The following
        // TCB therefore has to re-read all three active-state names before interpreting state 8.
        var middlePacket = {link: null, id: 72};
        var middleSeen = null;
        var middleTcb = new TaskControlBlock(null, ID_WORKER, 1, middlePacket, {
          run: function(packet) { middleSeen = packet; return null; }
        });
        var namesMutator = new TaskControlBlock(middleTcb, ID_WORKER, 1, null, {
          run: function() {
            STATE_SUSPENDED_RUNNABLE = 8;
            STATE_RUNNING = 16;
            STATE_RUNNABLE = 17;
            middleTcb.state = STATE_SUSPENDED_RUNNABLE;
            return middleTcb;
          }
        });
        namesMutator.state = STATE_RUNNING;
        var middleScheduler = new Scheduler();
        middleScheduler.list = namesMutator;
        middleScheduler.schedule();
        check(middleSeen === middlePacket, 'post-call constants re-read packet');
        check(middleTcb.state === 16 && middleScheduler.currentTcb === null,
              'post-call constants re-read state');

        STATE_SUSPENDED_RUNNABLE = 3;
        STATE_RUNNING = 0;
        STATE_RUNNABLE = 1;

        // Trusted state is also scoped to the direct continuation. Replace the next TCB's data
        // slot with an accessor from a generic task. Both the active and subsequent suspended
        // iterations must execute the getter, and markAsSuspended must execute the setter once.
        var descriptorScheduler = new Scheduler();
        var descriptorTcb = new TaskControlBlock(
            null, ID_DEVICE_A, 1, null, new DeviceTask(descriptorScheduler));
        descriptorTcb.state = STATE_RUNNING;
        var stateGets = 0, stateSets = 0, storedState = STATE_RUNNING;
        var descriptorMutator = new TaskControlBlock(
            descriptorTcb, ID_WORKER, 1, null, {
              run: function() {
                Object.defineProperty(descriptorTcb, 'state', {
                  configurable: true,
                  get: function() { stateGets++; return storedState; },
                  set: function(value) { stateSets++; storedState = value; }
                });
                return descriptorTcb;
              }
            });
        descriptorMutator.state = STATE_RUNNING;
        descriptorScheduler.list = descriptorMutator;
        descriptorScheduler.schedule();
        check(stateGets === 6 && stateSets === 1,
              'post-call state descriptor invoked exactly');
        check(storedState === STATE_SUSPENDED && descriptorScheduler.currentTcb === null,
              'post-call state descriptor preserved result');
        'ok'
        
});

;__ce.end(undefined);
