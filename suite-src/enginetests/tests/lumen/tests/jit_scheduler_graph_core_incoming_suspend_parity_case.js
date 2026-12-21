/*---
description: lumen tests::jit_scheduler_graph_core_incoming_suspend_parity_case
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("ReferenceError", function () {



        for (var i = 0; i < 110; i++) runRichards();
        function check(value, message) {
          if (!value) throw 'graph core incoming: ' + message;
        }
        function addSix(scheduler) {
          scheduler.addIdleTask(ID_IDLE, 0, null, 1);
          scheduler.addWorkerTask(ID_WORKER, 1000, null);
          scheduler.addHandlerTask(ID_HANDLER_A, 2000, null);
          scheduler.addHandlerTask(ID_HANDLER_B, 3000, null);
          scheduler.addDeviceTask(ID_DEVICE_A, 4000, null);
          scheduler.addDeviceTask(ID_DEVICE_B, 5000, null);
          for (var id = 0; id < NUMBER_OF_IDS; id++)
            scheduler.blocks[id].state = STATE_HELD;
        }

        // Three incoming DEVICE packets retain one complete canonical graph session while the
        // Active successor alternates pending RUNNABLE and final RUNNING state.
        var deviceScheduler = new Scheduler();
        addSix(deviceScheduler);
        var deviceCurrent = deviceScheduler.blocks[ID_HANDLER_A];
        var deviceTask = deviceCurrent.task;
        var d3 = new Packet(null, ID_WORKER, KIND_DEVICE);
        var d2 = new Packet(d3, ID_WORKER, KIND_DEVICE);
        var d1 = new Packet(d2, ID_WORKER, KIND_DEVICE);
        deviceCurrent.queue = d1;
        deviceCurrent.state = STATE_SUSPENDED_RUNNABLE;
        deviceScheduler.list = deviceCurrent;
        deviceScheduler.schedule();
        check(deviceTask.v2 === d1 && d1.link === d2 && d2.link === d3 &&
              d3.link === null, 'DEVICE bounded list and owners');
        check(deviceCurrent.queue === null &&
              deviceCurrent.state === STATE_SUSPENDED &&
              deviceScheduler.currentId === ID_HANDLER_A &&
              deviceScheduler.currentTcb === null,
              'DEVICE final scheduler state');

        // The second WORK packet takes the one-old-node append arm before the same CORE-backed
        // suspend tail. All other graph records remain canonical and held.
        var workScheduler = new Scheduler();
        addSix(workScheduler);
        var workCurrent = workScheduler.blocks[ID_HANDLER_A];
        var workTask = workCurrent.task;
        var w2 = new Packet(null, ID_HANDLER_A, KIND_WORK);
        var w1 = new Packet(w2, ID_HANDLER_A, KIND_WORK);
        workCurrent.queue = w1;
        workCurrent.state = STATE_SUSPENDED_RUNNABLE;
        workScheduler.list = workCurrent;
        workScheduler.schedule();
        check(workTask.v1 === w1 && w1.link === w2 && w2.link === null,
              'WORK bounded list and owners');
        check(workTask.v2 === null && workCurrent.queue === null &&
              workCurrent.state === STATE_SUSPENDED &&
              workScheduler.currentId === ID_HANDLER_A &&
              workScheduler.currentTcb === null,
              'WORK final scheduler state');
        check(deviceTask.scheduler === deviceScheduler &&
              workTask.scheduler === workScheduler &&
              deviceCurrent.link === deviceScheduler.blocks[ID_WORKER] &&
              workCurrent.link === workScheduler.blocks[ID_WORKER],
              'canonical graph identities retained');

        [deviceCurrent.state, deviceCurrent.queue === null,
         deviceTask.v2 === d1 && d3.link === null,
         deviceScheduler.currentTcb === null,
         workCurrent.state, workCurrent.queue === null,
         workTask.v1 === w1 && w2.link === null,
         workScheduler.currentTcb === null].join('|')
        
});

;__ce.end(undefined);
