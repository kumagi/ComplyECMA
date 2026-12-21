/*---
description: lumen tests::jit_scheduler_graph_active_packet_role_router_exact_roles
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("ReferenceError", function () {



        for (var i = 0; i < 110; i++) runRichards();
        function check(value, message) {
          if (!value) throw 'graph Active packet roles: ' + message;
        }
        function addSix(scheduler) {
          scheduler.addIdleTask(ID_IDLE, 0, null, 1);
          scheduler.addWorkerTask(ID_WORKER, 1000, null);
          scheduler.addHandlerTask(ID_HANDLER_A, 2000, null);
          scheduler.addHandlerTask(ID_HANDLER_B, 3000, null);
          scheduler.addDeviceTask(ID_DEVICE_A, 4000, null);
          scheduler.addDeviceTask(ID_DEVICE_B, 5000, null);
          for (var id = 0; id < NUMBER_OF_IDS; id++) scheduler.blocks[id].state = STATE_HELD;
        }

        // Each run retains a complete canonical graph, but publishes exactly one packet-bearing
        // role. Same-layout Worker and Handler records must still select their exact prototypes;
        // Device must not cascade through either role before taking the generic fallback.
        var workerScheduler = new Scheduler();
        addSix(workerScheduler);
        var worker = workerScheduler.blocks[ID_WORKER];
        var workerTask = worker.task;
        var workerPacket = new Packet(null, ID_WORKER, KIND_WORK);
        worker.queue = workerPacket;
        worker.state = STATE_SUSPENDED_RUNNABLE;
        workerScheduler.blocks[ID_HANDLER_B].state = STATE_SUSPENDED | STATE_HELD;
        workerScheduler.list = worker;
        workerScheduler.schedule();
        check(workerTask.v1 === ID_HANDLER_B && workerTask.v2 === DATA_SIZE &&
              workerPacket.id === ID_WORKER && workerPacket.a1 === 0 &&
              workerScheduler.blocks[ID_HANDLER_B].queue === workerPacket,
              'Worker exact packet role');
        check(worker.state === STATE_SUSPENDED && worker.queue === null &&
              workerScheduler.queueCount === 1,
              'Worker Active prefix, queue, and later null suspend');

        var handlerScheduler = new Scheduler();
        addSix(handlerScheduler);
        var handler = handlerScheduler.blocks[ID_HANDLER_A];
        var handlerTask = handler.task;
        var handlerPacket = new Packet(null, ID_HANDLER_A, KIND_DEVICE);
        handler.queue = handlerPacket;
        handler.state = STATE_SUSPENDED_RUNNABLE;
        handlerScheduler.list = handler;
        handlerScheduler.schedule();
        check(handlerTask.v1 === null && handlerTask.v2 === handlerPacket &&
              handlerPacket.link === null,
              'Handler exact incoming role');
        check(handler.state === STATE_SUSPENDED && handler.queue === null &&
              handlerScheduler.holdCount === 0 && handlerScheduler.queueCount === 0,
              'Handler suspended without Worker/Device effects');

        var deviceScheduler = new Scheduler();
        addSix(deviceScheduler);
        var device = deviceScheduler.blocks[ID_DEVICE_A];
        var deviceTask = device.task;
        var devicePacket = new Packet(null, ID_DEVICE_A, KIND_DEVICE);
        device.queue = devicePacket;
        device.state = STATE_SUSPENDED_RUNNABLE;
        deviceScheduler.list = device;
        deviceScheduler.schedule();
        check(deviceTask.v1 === devicePacket && devicePacket.link === null &&
              device.state === STATE_HELD && device.queue === null,
              'Device exact hold role');
        check(deviceScheduler.holdCount === 1 && deviceScheduler.queueCount === 0 &&
              deviceScheduler.currentId === ID_DEVICE_A &&
              deviceScheduler.currentTcb === null,
              'Device did not cross-dispatch');

        check(Object.keys(workerTask).join('|') === Object.keys(handlerTask).join('|') &&
              Object.getPrototypeOf(workerTask) !== Object.getPrototypeOf(handlerTask) &&
              deviceTask.scheduler === deviceScheduler,
              'role fixture identities');
        'ok'
        
});

;__ce.end(undefined);
