/*---
description: lumen tests::jit_scheduler_pc59_cold_epoch_orders_same_shape_device_and_handler_roles
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("ReferenceError", function () {



        for (var i = 0; i < 110; i++) runRichards();
        function check(value, message) {
          if (!value) throw 'pc59 cold roles: ' + message;
        }

        var deviceScheduler = new Scheduler();
        var deviceTask = new DeviceTask(deviceScheduler);
        var deviceTcb = new TaskControlBlock(
            null, ID_DEVICE_A, 1, null, deviceTask);
        deviceTcb.state = STATE_RUNNING;
        deviceScheduler.list = deviceTcb;

        // Construct both tasks with the exact same own properties, then change only the second
        // task's immediate prototype. Shape alone must not select Device ahead of Handler.
        var handlerScheduler = new Scheduler();
        var handlerTask = new DeviceTask(handlerScheduler);
        Object.setPrototypeOf(handlerTask, HandlerTask.prototype);
        var handlerTcb = new TaskControlBlock(
            null, ID_HANDLER_A, 1, null, handlerTask);
        handlerTcb.state = STATE_RUNNING;
        handlerScheduler.list = handlerTcb;
        var ownLayout = Object.keys(deviceTask).join('|');
        check(ownLayout === Object.keys(handlerTask).join('|') &&
              Object.getPrototypeOf(deviceTask) === DeviceTask.prototype &&
              Object.getPrototypeOf(handlerTask) === HandlerTask.prototype,
              'same own layout, distinct role prototypes');

        // Reject the scheduler shell before it establishes an epoch. pc59 must retain its full
        // exact-method checks when x28 is zero and dispatch each same-shaped task only once.
        var originalHeld = TaskControlBlock.prototype.isHeldOrSuspended;
        var originalDeviceRun = DeviceTask.prototype.run;
        var originalHandlerRun = HandlerTask.prototype.run;
        var heldHits = 0, deviceHits = 0, handlerHits = 0;
        var deviceSawNull = false, handlerSawNull = false;
        var deviceState = -1, handlerState = -1;
        var deviceCurrent = false, handlerCurrent = false;
        var deviceId = -1, handlerId = -1;
        TaskControlBlock.prototype.isHeldOrSuspended = function() {
          heldHits++;
          return originalHeld.call(this);
        };
        DeviceTask.prototype.run = function(packet) {
          deviceHits++;
          deviceSawNull = packet === null;
          deviceState = deviceTcb.state;
          deviceCurrent = deviceScheduler.currentTcb === deviceTcb;
          deviceId = deviceScheduler.currentId;
          return originalDeviceRun.call(this, packet);
        };
        HandlerTask.prototype.run = function(packet) {
          handlerHits++;
          handlerSawNull = packet === null;
          handlerState = handlerTcb.state;
          handlerCurrent = handlerScheduler.currentTcb === handlerTcb;
          handlerId = handlerScheduler.currentId;
          return originalHandlerRun.call(this, packet);
        };

        deviceScheduler.schedule();
        handlerScheduler.schedule();
        TaskControlBlock.prototype.isHeldOrSuspended = originalHeld;
        DeviceTask.prototype.run = originalDeviceRun;
        HandlerTask.prototype.run = originalHandlerRun;

        check(heldHits === 4, 'cold shell method called in source order');
        check(deviceHits === 1 && handlerHits === 1 &&
              deviceSawNull && handlerSawNull,
              'ordered role methods called once');
        check(deviceState === STATE_RUNNING && deviceCurrent &&
              deviceId === ID_DEVICE_A,
              'Device run entry');
        check(handlerState === STATE_RUNNING && handlerCurrent &&
              handlerId === ID_HANDLER_A,
              'Handler run entry');
        check(deviceTcb.state === STATE_SUSPENDED &&
              handlerTcb.state === STATE_SUSPENDED,
              'both roles suspended');
        check(deviceTcb.task === deviceTask && handlerTcb.task === handlerTask &&
              deviceTask.scheduler === deviceScheduler &&
              handlerTask.scheduler === handlerScheduler,
              'task and scheduler owners retained');
        check(deviceScheduler.list === deviceTcb &&
              handlerScheduler.list === handlerTcb &&
              deviceScheduler.currentTcb === null &&
              handlerScheduler.currentTcb === null,
              'cold dispatch completed');
        'ok'
        
});

;__ce.end(undefined);
