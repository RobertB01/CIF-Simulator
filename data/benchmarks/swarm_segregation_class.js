/** Tuples. */


/** spec code generated from a CIF specification. */
class spec_class {
    /** specEnum declaration. It contains the single merged enum from the CIF model. */
    specEnum = Object.freeze({
        /** Literal "q1". */
        _q1: Symbol("q1"),

        /** Literal "q2". */
        _q2: Symbol("q2"),

        /** Literal "q3". */
        _q3: Symbol("q3"),

        /** Literal "q4". */
        _q4: Symbol("q4")
    })

    /** Should execution timing information be provided? */
    doInfoExec = true;

    /** Should executed event information be provided? */
    doInfoEvent = true;

    /** Should print output be provided? */
    doInfoPrintOutput = true;

    /** Should state output be provided? */
    doStateOutput = false;

    /** Should transition output be provided? */
    doTransitionOutput = true;

    /** Whether the constants have been initialized already. */
    constantsInitialized = false;

    /** Whether the SVG copy and move declarations have been applied already. */
    svgCopiesAndMovesApplied = false;

    /** Whether this is the first time the code is (to be) executed. */
    firstExec;

    /** The names of all the events. */
    EVENT_NAMES = [
        "getB",
        "getG",
        "getNotB",
        "getNotG",
        "getNotR",
        "getR",
        "moveEnded",
        "moveFW",
        "moveStop",
        "press",
        "sendB",
        "sendG",
        "sendNothing",
        "sendR",
        "turnCCW",
        "turnCW"
    ];


    /** Variable 'time', tracks elapsed time for a session. */
    time;

    /**
     * The frequency in times per second, that the code should
     * be executed (if positive), or execute as fast as possible, that is
     * as many times per second as possible (if negative or zero).
     */
    frequency = 60;

    /**
     * Whether the next execution is the first execution of the session.
     * Used to initialize time-related variables for starting, pausing,
     * resuming or resetting each session.
     */
    first;

    /**
     * Whether the simulation is currently running, and should process
     * user input, or is paused.
     */
    playing;

    /** The start time of the current session. */
    startMilli;

    /**
     * The targeted end time of the current/next cycle, to ensure
     * that the duration of the cycle matches with the configured
     * frequency.
     */
    targetMilli;


    /** Discrete variable "Configure". */
    Configure_;

    /** Discrete variable "MoveStrategy". */
    MoveStrategy_;

    /** Discrete variable "OnlyFollowersMove". */
    OnlyFollowersMove_;

    /** Discrete variable "RobotMotion". */
    RobotMotion_;

    /** Discrete variable "RobotType". */
    RobotType_;

    /** Discrete variable "SensorPresenceLeaderB". */
    SensorPresenceLeaderB_;

    /** Discrete variable "SensorPresenceLeaderG". */
    SensorPresenceLeaderG_;

    /** Discrete variable "SensorPresenceLeaderR". */
    SensorPresenceLeaderR_;


    /** SVG output elements. */


    /**
     * SVG input queue with functions for handling clicked SVG
     * input elements, from first clicked at the head of the array
     * to last clicked at the tail of the array.
     */
    svgInQueue;

    /**
     * The SVG input id corresponding to the SVG input element that
     * was clicked. Is 'null' if no SVG input element was clicked so
     * far, or all clicks have already been processed.
     */
    svgInId;

    /**
     * The 0-based index of the event corresponding to the SVG input
     * element that was clicked. Is '-1' if no SVG input element was
     * clicked so far, or all clicks have already been processed.
     */
    svgInEvent;

    /** SVG input click event handlers. */


    /** SVG input event setters. */


    /** Starts the simulation. */
    start() {
        if (!this.playing) {
            this.playing = true;
            this.exec();
        }
    }

    /** Stops the simulation. */
    stop() {
        if (this.playing) {
            this.playing = false;
        }
    }

    /** Resets the object to its initial state. */
    reset() {
        this.stop();
        this.firstExec = true;
        this.time = 0.0;
        this.first = true;
        this.timePaused = null;
        this.initState();
        this.initUI();
        this.updateUI();
    }

    /**
     * Execute the code once. Inputs are read, transitions are executed until
     * none are possible, outputs are written, etc.
     *
     * @param newTime The time in seconds, since the start of the first
     *      execution.
     * @throws {specException} In case of a runtime error caused by code
     *      generated from the CIF model.
     */
    execOnce(newTime) {
        // Pre execution notification.
        this.preExec();

        // Update values of input variables.
        this.updateInputs();

        // Initialize the state.
        if (this.firstExec) {
            this.initState();
        }

        // Calculate time delta.
        var delta = newTime - this.time;

        // Update values of continuous variables.
        if (!this.firstExec) {
                        // No continuous variables, except variable 'time'.
        }

        // Update time.
        this.time = newTime;

        // Apply print declarations.
        if (this.firstExec) {
            // For 'initial' transition.
            if (this.doInfoPrintOutput) this.printOutput(-3, true);
            if (this.doInfoPrintOutput) this.printOutput(-3, false);
            if (this.doStateOutput) spec.log('Initial state: ' + spec.getStateText());
            if (this.doStateOutput || this.doTransitionOutput) this.log('');

        } else {
            // For 'post' of time transition.
            if (this.doInfoPrintOutput) this.printOutput(-2, false);
        }

        // Execute environment events and SVG input events as long as they are possible, emptying the SVG input queue.
        while (true) {
            // Handle next element from SVG input queue, if not already already processing one.
            if (this.svgInEvent == -1 && this.svgInQueue.length > 0) {
                var func = this.svgInQueue.shift(); // Remove head of the queue.
                func(); // Call function, to set the event to allow.
            }

            // Try to execute an SVG input mapping with updates for each environment event, and an edge for each SVG
            // input event.
            var anythingExecuted = false;



            // Stop if no SVG input mapping and no edge was executed, and no more SVG input clicks are to be processed.
            if (!anythingExecuted && this.svgInQueue.length == 0) {
                break;
            }
        }

        // Make sure all outstanding SVG input clicks have been processed.
        console.assert(this.svgInEvent == -1 && this.svgInQueue.length == 0);

        // Execute uncontrollable edges as long as they are possible.
        while (true) {
            // Try to execute an edge for each event.
            var edgeExecuted = false;

            // Event "getB".
            anythingExecuted |= this.execEdge0();

            // Event "getG".
            anythingExecuted |= this.execEdge1();

            // Event "getNotB".
            anythingExecuted |= this.execEdge2();

            // Event "getNotG".
            anythingExecuted |= this.execEdge3();

            // Event "getNotR".
            anythingExecuted |= this.execEdge4();

            // Event "getR".
            anythingExecuted |= this.execEdge5();

            // Event "moveEnded".
            anythingExecuted |= this.execEdge6();

            // Event "press".
            anythingExecuted |= this.execEdge7();

            // Stop if no edge was executed.
            if (!edgeExecuted) {
                break;
            }
        }

        // Execute controllable edges as long as they are possible.
        while (true) {
            // Try to execute an edge for each event.
            var edgeExecuted = false;

            // Event "moveFW".
            anythingExecuted |= this.execEdge8();

            // Event "moveStop".
            anythingExecuted |= this.execEdge9();

            // Event "sendB".
            anythingExecuted |= this.execEdge10();

            // Event "sendG".
            anythingExecuted |= this.execEdge11();

            // Event "sendNothing".
            anythingExecuted |= this.execEdge12();

            // Event "sendR".
            anythingExecuted |= this.execEdge13();

            // Event "turnCCW".
            anythingExecuted |= this.execEdge14();

            // Event "turnCW".
            anythingExecuted |= this.execEdge15();

            // Stop if no edge was executed.
            if (!edgeExecuted) {
                break;
            }
        }

        // Apply print declarations for 'pre' of time transition.
        if (this.doInfoPrintOutput) this.printOutput(-2, true);

        // Post execution notification.
        this.postExec();

        // Done.
        this.firstExec = false;
    }

    /**
     * Calls {@link #execWhile}, which repeatedly {@link #execOnce executes the code}.
     *
     * @throws {specException} In case of a runtime error caused by code
     *      generated from the CIF model.
     */
    exec() {
        this.execWhile(1);
    }

    /**
     * Repeatedly {@link #execOnce executes the code}.
     *
     * @param delay The delay before executing, in milliseconds.
     *
     * @throws {specException} In case of a runtime error caused by code
     *      generated from the CIF model.
     */
    execWhile(delay) {
        setTimeout(
            function () {
                // Pre execution timing.
                var now = Date.now();
                var preMilli = now;

                // On first execution, initialize variables for timing.
                if (spec.first) {
                    spec.first = false;
                    spec.startMilli = now;
                    spec.targetMilli = spec.startMilli;
                    preMilli = spec.startMilli;
                }

                // Handle pausing/playing.
                if (!spec.playing) {
                    spec.timePaused = now;
                    return;
                }

                if (spec.timePaused) {
                    spec.startMilli += (now - spec.timePaused);
                    spec.targetMilli += (now - spec.timePaused);
                    spec.timePaused = null;
                }

                // Get cycle time and current 'time'.
                var frequency = spec.frequency;
                var cycleMilli = (frequency <= 0) ? -1 : 1e3 / frequency;
                var timeMilli = preMilli - spec.startMilli;

                // Execute once.
                spec.execOnce(timeMilli / 1e3);

                // Post execution timing.
                var postMilli = Date.now();
                var duration = postMilli - preMilli;
                if (spec.doInfoExec) {
                    spec.infoExec(duration, cycleMilli);
                }

                // Ensure frequency.
                var remainderMilli = 0;
                if (frequency > 0) {
                    spec.targetMilli += cycleMilli;
                    remainderMilli = spec.targetMilli - postMilli;
                }

                // Execute again.
                spec.execWhile(remainderMilli > 0 ? remainderMilli : 0);
            },
        delay);
    }

    /**
     * Execute code for edge with index 0 and event "getB".
     *
     * @return 'true' if the edge was executed, 'false' otherwise.
     * @throws {specException} In case of a runtime error caused by code
    *       generated from the CIF model.
     */
    execEdge0() {
        try {
            var guard;
            try {
                guard = (((spec.MoveStrategy_) == (spec.specEnum._q1)) || (((spec.MoveStrategy_) == (spec.specEnum._q2)) || ((spec.MoveStrategy_) == (spec.specEnum._q3)))) && ((spec.SensorPresenceLeaderB_) == (spec.specEnum._q1));
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to evaluate guard.", e);
                }
                throw e;
            }

            if (!guard) {
                return false;
            }

            if (this.doInfoPrintOutput) this.printOutput(0, true);
            if (this.doInfoEvent) this.infoEvent(0, true);

            try {
                if ((spec.MoveStrategy_) == (spec.specEnum._q1)) {
                    spec.MoveStrategy_ = spec.specEnum._q2;
                } else if ((spec.MoveStrategy_) == (spec.specEnum._q2)) {
                    spec.MoveStrategy_ = spec.specEnum._q3;
                } else if ((spec.MoveStrategy_) == (spec.specEnum._q3)) {
                    spec.MoveStrategy_ = spec.specEnum._q4;
                }
                spec.SensorPresenceLeaderB_ = spec.specEnum._q2;
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to execute update(s).", e);
                }
                throw e;
            }

            if (this.doInfoEvent) this.infoEvent(0, false);
            if (this.doInfoPrintOutput) this.printOutput(0, false);
            if (this.doStateOutput || this.doTransitionOutput) this.log('');
            return true;
        } catch (e) {
            if (e instanceof specException) {
                e = new specException("Failed to (try to) execute event \"getB\".", e);
                this.runtimeError(e);
            }
            throw e;
        }
    }

    /**
     * Execute code for edge with index 1 and event "getG".
     *
     * @return 'true' if the edge was executed, 'false' otherwise.
     * @throws {specException} In case of a runtime error caused by code
    *       generated from the CIF model.
     */
    execEdge1() {
        try {
            var guard;
            try {
                guard = (((spec.MoveStrategy_) == (spec.specEnum._q1)) || (((spec.MoveStrategy_) == (spec.specEnum._q2)) || ((spec.MoveStrategy_) == (spec.specEnum._q3)))) && ((spec.SensorPresenceLeaderG_) == (spec.specEnum._q1));
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to evaluate guard.", e);
                }
                throw e;
            }

            if (!guard) {
                return false;
            }

            if (this.doInfoPrintOutput) this.printOutput(1, true);
            if (this.doInfoEvent) this.infoEvent(1, true);

            try {
                if ((spec.MoveStrategy_) == (spec.specEnum._q1)) {
                    spec.MoveStrategy_ = spec.specEnum._q2;
                } else if ((spec.MoveStrategy_) == (spec.specEnum._q2)) {
                    spec.MoveStrategy_ = spec.specEnum._q3;
                } else if ((spec.MoveStrategy_) == (spec.specEnum._q3)) {
                    spec.MoveStrategy_ = spec.specEnum._q4;
                }
                spec.SensorPresenceLeaderG_ = spec.specEnum._q2;
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to execute update(s).", e);
                }
                throw e;
            }

            if (this.doInfoEvent) this.infoEvent(1, false);
            if (this.doInfoPrintOutput) this.printOutput(1, false);
            if (this.doStateOutput || this.doTransitionOutput) this.log('');
            return true;
        } catch (e) {
            if (e instanceof specException) {
                e = new specException("Failed to (try to) execute event \"getG\".", e);
                this.runtimeError(e);
            }
            throw e;
        }
    }

    /**
     * Execute code for edge with index 2 and event "getNotB".
     *
     * @return 'true' if the edge was executed, 'false' otherwise.
     * @throws {specException} In case of a runtime error caused by code
    *       generated from the CIF model.
     */
    execEdge2() {
        try {
            var guard;
            try {
                guard = (((spec.MoveStrategy_) == (spec.specEnum._q2)) || (((spec.MoveStrategy_) == (spec.specEnum._q3)) || ((spec.MoveStrategy_) == (spec.specEnum._q4)))) && ((spec.SensorPresenceLeaderB_) == (spec.specEnum._q2));
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to evaluate guard.", e);
                }
                throw e;
            }

            if (!guard) {
                return false;
            }

            if (this.doInfoPrintOutput) this.printOutput(2, true);
            if (this.doInfoEvent) this.infoEvent(2, true);

            try {
                if ((spec.MoveStrategy_) == (spec.specEnum._q2)) {
                    spec.MoveStrategy_ = spec.specEnum._q1;
                } else if ((spec.MoveStrategy_) == (spec.specEnum._q3)) {
                    spec.MoveStrategy_ = spec.specEnum._q2;
                } else if ((spec.MoveStrategy_) == (spec.specEnum._q4)) {
                    spec.MoveStrategy_ = spec.specEnum._q3;
                }
                spec.SensorPresenceLeaderB_ = spec.specEnum._q1;
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to execute update(s).", e);
                }
                throw e;
            }

            if (this.doInfoEvent) this.infoEvent(2, false);
            if (this.doInfoPrintOutput) this.printOutput(2, false);
            if (this.doStateOutput || this.doTransitionOutput) this.log('');
            return true;
        } catch (e) {
            if (e instanceof specException) {
                e = new specException("Failed to (try to) execute event \"getNotB\".", e);
                this.runtimeError(e);
            }
            throw e;
        }
    }

    /**
     * Execute code for edge with index 3 and event "getNotG".
     *
     * @return 'true' if the edge was executed, 'false' otherwise.
     * @throws {specException} In case of a runtime error caused by code
    *       generated from the CIF model.
     */
    execEdge3() {
        try {
            var guard;
            try {
                guard = (((spec.MoveStrategy_) == (spec.specEnum._q2)) || (((spec.MoveStrategy_) == (spec.specEnum._q3)) || ((spec.MoveStrategy_) == (spec.specEnum._q4)))) && ((spec.SensorPresenceLeaderG_) == (spec.specEnum._q2));
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to evaluate guard.", e);
                }
                throw e;
            }

            if (!guard) {
                return false;
            }

            if (this.doInfoPrintOutput) this.printOutput(3, true);
            if (this.doInfoEvent) this.infoEvent(3, true);

            try {
                if ((spec.MoveStrategy_) == (spec.specEnum._q2)) {
                    spec.MoveStrategy_ = spec.specEnum._q1;
                } else if ((spec.MoveStrategy_) == (spec.specEnum._q3)) {
                    spec.MoveStrategy_ = spec.specEnum._q2;
                } else if ((spec.MoveStrategy_) == (spec.specEnum._q4)) {
                    spec.MoveStrategy_ = spec.specEnum._q3;
                }
                spec.SensorPresenceLeaderG_ = spec.specEnum._q1;
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to execute update(s).", e);
                }
                throw e;
            }

            if (this.doInfoEvent) this.infoEvent(3, false);
            if (this.doInfoPrintOutput) this.printOutput(3, false);
            if (this.doStateOutput || this.doTransitionOutput) this.log('');
            return true;
        } catch (e) {
            if (e instanceof specException) {
                e = new specException("Failed to (try to) execute event \"getNotG\".", e);
                this.runtimeError(e);
            }
            throw e;
        }
    }

    /**
     * Execute code for edge with index 4 and event "getNotR".
     *
     * @return 'true' if the edge was executed, 'false' otherwise.
     * @throws {specException} In case of a runtime error caused by code
    *       generated from the CIF model.
     */
    execEdge4() {
        try {
            var guard;
            try {
                guard = (((spec.MoveStrategy_) == (spec.specEnum._q2)) || (((spec.MoveStrategy_) == (spec.specEnum._q3)) || ((spec.MoveStrategy_) == (spec.specEnum._q4)))) && ((spec.SensorPresenceLeaderR_) == (spec.specEnum._q2));
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to evaluate guard.", e);
                }
                throw e;
            }

            if (!guard) {
                return false;
            }

            if (this.doInfoPrintOutput) this.printOutput(4, true);
            if (this.doInfoEvent) this.infoEvent(4, true);

            try {
                if ((spec.MoveStrategy_) == (spec.specEnum._q2)) {
                    spec.MoveStrategy_ = spec.specEnum._q1;
                } else if ((spec.MoveStrategy_) == (spec.specEnum._q3)) {
                    spec.MoveStrategy_ = spec.specEnum._q2;
                } else if ((spec.MoveStrategy_) == (spec.specEnum._q4)) {
                    spec.MoveStrategy_ = spec.specEnum._q3;
                }
                spec.SensorPresenceLeaderR_ = spec.specEnum._q1;
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to execute update(s).", e);
                }
                throw e;
            }

            if (this.doInfoEvent) this.infoEvent(4, false);
            if (this.doInfoPrintOutput) this.printOutput(4, false);
            if (this.doStateOutput || this.doTransitionOutput) this.log('');
            return true;
        } catch (e) {
            if (e instanceof specException) {
                e = new specException("Failed to (try to) execute event \"getNotR\".", e);
                this.runtimeError(e);
            }
            throw e;
        }
    }

    /**
     * Execute code for edge with index 5 and event "getR".
     *
     * @return 'true' if the edge was executed, 'false' otherwise.
     * @throws {specException} In case of a runtime error caused by code
    *       generated from the CIF model.
     */
    execEdge5() {
        try {
            var guard;
            try {
                guard = (((spec.MoveStrategy_) == (spec.specEnum._q1)) || (((spec.MoveStrategy_) == (spec.specEnum._q2)) || ((spec.MoveStrategy_) == (spec.specEnum._q3)))) && ((spec.SensorPresenceLeaderR_) == (spec.specEnum._q1));
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to evaluate guard.", e);
                }
                throw e;
            }

            if (!guard) {
                return false;
            }

            if (this.doInfoPrintOutput) this.printOutput(5, true);
            if (this.doInfoEvent) this.infoEvent(5, true);

            try {
                if ((spec.MoveStrategy_) == (spec.specEnum._q1)) {
                    spec.MoveStrategy_ = spec.specEnum._q2;
                } else if ((spec.MoveStrategy_) == (spec.specEnum._q2)) {
                    spec.MoveStrategy_ = spec.specEnum._q3;
                } else if ((spec.MoveStrategy_) == (spec.specEnum._q3)) {
                    spec.MoveStrategy_ = spec.specEnum._q4;
                }
                spec.SensorPresenceLeaderR_ = spec.specEnum._q2;
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to execute update(s).", e);
                }
                throw e;
            }

            if (this.doInfoEvent) this.infoEvent(5, false);
            if (this.doInfoPrintOutput) this.printOutput(5, false);
            if (this.doStateOutput || this.doTransitionOutput) this.log('');
            return true;
        } catch (e) {
            if (e instanceof specException) {
                e = new specException("Failed to (try to) execute event \"getR\".", e);
                this.runtimeError(e);
            }
            throw e;
        }
    }

    /**
     * Execute code for edge with index 6 and event "moveEnded".
     *
     * @return 'true' if the edge was executed, 'false' otherwise.
     * @throws {specException} In case of a runtime error caused by code
    *       generated from the CIF model.
     */
    execEdge6() {
        try {
            var guard;
            try {
                guard = (spec.RobotMotion_) == (spec.specEnum._q2);
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to evaluate guard.", e);
                }
                throw e;
            }

            if (!guard) {
                return false;
            }

            if (this.doInfoPrintOutput) this.printOutput(6, true);
            if (this.doInfoEvent) this.infoEvent(6, true);

            try {
                spec.RobotMotion_ = spec.specEnum._q1;
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to execute update(s).", e);
                }
                throw e;
            }

            if (this.doInfoEvent) this.infoEvent(6, false);
            if (this.doInfoPrintOutput) this.printOutput(6, false);
            if (this.doStateOutput || this.doTransitionOutput) this.log('');
            return true;
        } catch (e) {
            if (e instanceof specException) {
                e = new specException("Failed to (try to) execute event \"moveEnded\".", e);
                this.runtimeError(e);
            }
            throw e;
        }
    }

    /**
     * Execute code for edge with index 7 and event "press".
     *
     * @return 'true' if the edge was executed, 'false' otherwise.
     * @throws {specException} In case of a runtime error caused by code
    *       generated from the CIF model.
     */
    execEdge7() {
        try {
            var guard;
            try {
                guard = ((spec.Configure_) == (spec.specEnum._q1)) || ((spec.Configure_) == (spec.specEnum._q2));
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to evaluate guard.", e);
                }
                throw e;
            }

            if (!guard) {
                return false;
            }

            if (this.doInfoPrintOutput) this.printOutput(9, true);
            if (this.doInfoEvent) this.infoEvent(9, true);

            try {
                if ((spec.Configure_) == (spec.specEnum._q1)) {
                    spec.Configure_ = spec.specEnum._q2;
                } else if ((spec.Configure_) == (spec.specEnum._q2)) {
                    spec.Configure_ = spec.specEnum._q2;
                }
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to execute update(s).", e);
                }
                throw e;
            }

            if (this.doInfoEvent) this.infoEvent(9, false);
            if (this.doInfoPrintOutput) this.printOutput(9, false);
            if (this.doStateOutput || this.doTransitionOutput) this.log('');
            return true;
        } catch (e) {
            if (e instanceof specException) {
                e = new specException("Failed to (try to) execute event \"press\".", e);
                this.runtimeError(e);
            }
            throw e;
        }
    }

    /**
     * Execute code for edge with index 8 and event "moveFW".
     *
     * @return 'true' if the edge was executed, 'false' otherwise.
     * @throws {specException} In case of a runtime error caused by code
    *       generated from the CIF model.
     */
    execEdge8() {
        try {
            var guard;
            try {
                guard = (((spec.MoveStrategy_) == (spec.specEnum._q3)) || ((spec.MoveStrategy_) == (spec.specEnum._q4))) && (((spec.OnlyFollowersMove_) == (spec.specEnum._q1)) && ((spec.RobotMotion_) == (spec.specEnum._q1)));
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to evaluate guard.", e);
                }
                throw e;
            }

            if (!guard) {
                return false;
            }

            if (this.doInfoPrintOutput) this.printOutput(7, true);
            if (this.doInfoEvent) this.infoEvent(7, true);

            try {
                spec.RobotMotion_ = spec.specEnum._q2;
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to execute update(s).", e);
                }
                throw e;
            }

            if (this.doInfoEvent) this.infoEvent(7, false);
            if (this.doInfoPrintOutput) this.printOutput(7, false);
            if (this.doStateOutput || this.doTransitionOutput) this.log('');
            return true;
        } catch (e) {
            if (e instanceof specException) {
                e = new specException("Failed to (try to) execute event \"moveFW\".", e);
                this.runtimeError(e);
            }
            throw e;
        }
    }

    /**
     * Execute code for edge with index 9 and event "moveStop".
     *
     * @return 'true' if the edge was executed, 'false' otherwise.
     * @throws {specException} In case of a runtime error caused by code
    *       generated from the CIF model.
     */
    execEdge9() {
        try {
            var guard;
            try {
                guard = (((spec.MoveStrategy_) == (spec.specEnum._q1)) || ((spec.MoveStrategy_) == (spec.specEnum._q2))) && ((spec.RobotMotion_) == (spec.specEnum._q2));
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to evaluate guard.", e);
                }
                throw e;
            }

            if (!guard) {
                return false;
            }

            if (this.doInfoPrintOutput) this.printOutput(8, true);
            if (this.doInfoEvent) this.infoEvent(8, true);

            try {
                spec.RobotMotion_ = spec.specEnum._q1;
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to execute update(s).", e);
                }
                throw e;
            }

            if (this.doInfoEvent) this.infoEvent(8, false);
            if (this.doInfoPrintOutput) this.printOutput(8, false);
            if (this.doStateOutput || this.doTransitionOutput) this.log('');
            return true;
        } catch (e) {
            if (e instanceof specException) {
                e = new specException("Failed to (try to) execute event \"moveStop\".", e);
                this.runtimeError(e);
            }
            throw e;
        }
    }

    /**
     * Execute code for edge with index 10 and event "sendB".
     *
     * @return 'true' if the edge was executed, 'false' otherwise.
     * @throws {specException} In case of a runtime error caused by code
    *       generated from the CIF model.
     */
    execEdge10() {
        try {
            var guard;
            try {
                guard = ((spec.Configure_) == (spec.specEnum._q2)) && ((((spec.OnlyFollowersMove_) == (spec.specEnum._q1)) || ((spec.OnlyFollowersMove_) == (spec.specEnum._q2))) && ((spec.RobotType_) == (spec.specEnum._q3)));
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to evaluate guard.", e);
                }
                throw e;
            }

            if (!guard) {
                return false;
            }

            if (this.doInfoPrintOutput) this.printOutput(10, true);
            if (this.doInfoEvent) this.infoEvent(10, true);

            try {
                spec.Configure_ = spec.specEnum._q1;
                if ((spec.OnlyFollowersMove_) == (spec.specEnum._q1)) {
                    spec.OnlyFollowersMove_ = spec.specEnum._q2;
                } else if ((spec.OnlyFollowersMove_) == (spec.specEnum._q2)) {
                    spec.OnlyFollowersMove_ = spec.specEnum._q2;
                }
                spec.RobotType_ = spec.specEnum._q4;
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to execute update(s).", e);
                }
                throw e;
            }

            if (this.doInfoEvent) this.infoEvent(10, false);
            if (this.doInfoPrintOutput) this.printOutput(10, false);
            if (this.doStateOutput || this.doTransitionOutput) this.log('');
            return true;
        } catch (e) {
            if (e instanceof specException) {
                e = new specException("Failed to (try to) execute event \"sendB\".", e);
                this.runtimeError(e);
            }
            throw e;
        }
    }

    /**
     * Execute code for edge with index 11 and event "sendG".
     *
     * @return 'true' if the edge was executed, 'false' otherwise.
     * @throws {specException} In case of a runtime error caused by code
    *       generated from the CIF model.
     */
    execEdge11() {
        try {
            var guard;
            try {
                guard = ((spec.Configure_) == (spec.specEnum._q2)) && ((((spec.OnlyFollowersMove_) == (spec.specEnum._q1)) || ((spec.OnlyFollowersMove_) == (spec.specEnum._q2))) && ((spec.RobotType_) == (spec.specEnum._q2)));
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to evaluate guard.", e);
                }
                throw e;
            }

            if (!guard) {
                return false;
            }

            if (this.doInfoPrintOutput) this.printOutput(11, true);
            if (this.doInfoEvent) this.infoEvent(11, true);

            try {
                spec.Configure_ = spec.specEnum._q1;
                if ((spec.OnlyFollowersMove_) == (spec.specEnum._q1)) {
                    spec.OnlyFollowersMove_ = spec.specEnum._q2;
                } else if ((spec.OnlyFollowersMove_) == (spec.specEnum._q2)) {
                    spec.OnlyFollowersMove_ = spec.specEnum._q2;
                }
                spec.RobotType_ = spec.specEnum._q3;
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to execute update(s).", e);
                }
                throw e;
            }

            if (this.doInfoEvent) this.infoEvent(11, false);
            if (this.doInfoPrintOutput) this.printOutput(11, false);
            if (this.doStateOutput || this.doTransitionOutput) this.log('');
            return true;
        } catch (e) {
            if (e instanceof specException) {
                e = new specException("Failed to (try to) execute event \"sendG\".", e);
                this.runtimeError(e);
            }
            throw e;
        }
    }

    /**
     * Execute code for edge with index 12 and event "sendNothing".
     *
     * @return 'true' if the edge was executed, 'false' otherwise.
     * @throws {specException} In case of a runtime error caused by code
    *       generated from the CIF model.
     */
    execEdge12() {
        try {
            var guard;
            try {
                guard = ((spec.Configure_) == (spec.specEnum._q2)) && (((spec.OnlyFollowersMove_) == (spec.specEnum._q2)) && ((spec.RobotType_) == (spec.specEnum._q4)));
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to evaluate guard.", e);
                }
                throw e;
            }

            if (!guard) {
                return false;
            }

            if (this.doInfoPrintOutput) this.printOutput(12, true);
            if (this.doInfoEvent) this.infoEvent(12, true);

            try {
                spec.Configure_ = spec.specEnum._q1;
                spec.OnlyFollowersMove_ = spec.specEnum._q1;
                spec.RobotType_ = spec.specEnum._q1;
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to execute update(s).", e);
                }
                throw e;
            }

            if (this.doInfoEvent) this.infoEvent(12, false);
            if (this.doInfoPrintOutput) this.printOutput(12, false);
            if (this.doStateOutput || this.doTransitionOutput) this.log('');
            return true;
        } catch (e) {
            if (e instanceof specException) {
                e = new specException("Failed to (try to) execute event \"sendNothing\".", e);
                this.runtimeError(e);
            }
            throw e;
        }
    }

    /**
     * Execute code for edge with index 13 and event "sendR".
     *
     * @return 'true' if the edge was executed, 'false' otherwise.
     * @throws {specException} In case of a runtime error caused by code
    *       generated from the CIF model.
     */
    execEdge13() {
        try {
            var guard;
            try {
                guard = ((spec.Configure_) == (spec.specEnum._q2)) && ((((spec.OnlyFollowersMove_) == (spec.specEnum._q1)) || ((spec.OnlyFollowersMove_) == (spec.specEnum._q2))) && ((spec.RobotType_) == (spec.specEnum._q1)));
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to evaluate guard.", e);
                }
                throw e;
            }

            if (!guard) {
                return false;
            }

            if (this.doInfoPrintOutput) this.printOutput(13, true);
            if (this.doInfoEvent) this.infoEvent(13, true);

            try {
                spec.Configure_ = spec.specEnum._q1;
                if ((spec.OnlyFollowersMove_) == (spec.specEnum._q1)) {
                    spec.OnlyFollowersMove_ = spec.specEnum._q2;
                } else if ((spec.OnlyFollowersMove_) == (spec.specEnum._q2)) {
                    spec.OnlyFollowersMove_ = spec.specEnum._q2;
                }
                spec.RobotType_ = spec.specEnum._q2;
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to execute update(s).", e);
                }
                throw e;
            }

            if (this.doInfoEvent) this.infoEvent(13, false);
            if (this.doInfoPrintOutput) this.printOutput(13, false);
            if (this.doStateOutput || this.doTransitionOutput) this.log('');
            return true;
        } catch (e) {
            if (e instanceof specException) {
                e = new specException("Failed to (try to) execute event \"sendR\".", e);
                this.runtimeError(e);
            }
            throw e;
        }
    }

    /**
     * Execute code for edge with index 14 and event "turnCCW".
     *
     * @return 'true' if the edge was executed, 'false' otherwise.
     * @throws {specException} In case of a runtime error caused by code
    *       generated from the CIF model.
     */
    execEdge14() {
        try {
            var guard;
            try {
                guard = (((spec.MoveStrategy_) == (spec.specEnum._q3)) || ((spec.MoveStrategy_) == (spec.specEnum._q4))) && (((spec.OnlyFollowersMove_) == (spec.specEnum._q1)) && ((spec.RobotMotion_) == (spec.specEnum._q1)));
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to evaluate guard.", e);
                }
                throw e;
            }

            if (!guard) {
                return false;
            }

            if (this.doInfoPrintOutput) this.printOutput(14, true);
            if (this.doInfoEvent) this.infoEvent(14, true);

            try {
                spec.RobotMotion_ = spec.specEnum._q2;
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to execute update(s).", e);
                }
                throw e;
            }

            if (this.doInfoEvent) this.infoEvent(14, false);
            if (this.doInfoPrintOutput) this.printOutput(14, false);
            if (this.doStateOutput || this.doTransitionOutput) this.log('');
            return true;
        } catch (e) {
            if (e instanceof specException) {
                e = new specException("Failed to (try to) execute event \"turnCCW\".", e);
                this.runtimeError(e);
            }
            throw e;
        }
    }

    /**
     * Execute code for edge with index 15 and event "turnCW".
     *
     * @return 'true' if the edge was executed, 'false' otherwise.
     * @throws {specException} In case of a runtime error caused by code
    *       generated from the CIF model.
     */
    execEdge15() {
        try {
            var guard;
            try {
                guard = (((spec.MoveStrategy_) == (spec.specEnum._q3)) || ((spec.MoveStrategy_) == (spec.specEnum._q4))) && (((spec.OnlyFollowersMove_) == (spec.specEnum._q1)) && ((spec.RobotMotion_) == (spec.specEnum._q1)));
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to evaluate guard.", e);
                }
                throw e;
            }

            if (!guard) {
                return false;
            }

            if (this.doInfoPrintOutput) this.printOutput(15, true);
            if (this.doInfoEvent) this.infoEvent(15, true);

            try {
                spec.RobotMotion_ = spec.specEnum._q2;
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to execute update(s).", e);
                }
                throw e;
            }

            if (this.doInfoEvent) this.infoEvent(15, false);
            if (this.doInfoPrintOutput) this.printOutput(15, false);
            if (this.doStateOutput || this.doTransitionOutput) this.log('');
            return true;
        } catch (e) {
            if (e instanceof specException) {
                e = new specException("Failed to (try to) execute event \"turnCW\".", e);
                this.runtimeError(e);
            }
            throw e;
        }
    }

    /**
     * Initializes the state.
     *
     * @throws {specException} In case of a runtime error caused by code
     *      generated from the CIF model.
     */
    initState() {
        // Initialize constants, if not yet done so.
        if (!this.constantsInitialized) {
            this.constantsInitialized = true;

        }

        // Initialize SVG input.
        this.svgInQueue = [];
        this.svgInId = null;
        this.svgInEvent = -1;


        // CIF model state variables.
        try {
            spec.Configure_ = spec.specEnum._q1;
        } catch (e) {
            if (e instanceof specException) {
                e = new specException("Failed to evaluate the initial value of variable \"Configure\".", e);
                this.runtimeError(e);
            }
            throw e;
        }
        try {
            spec.MoveStrategy_ = spec.specEnum._q1;
        } catch (e) {
            if (e instanceof specException) {
                e = new specException("Failed to evaluate the initial value of variable \"MoveStrategy\".", e);
                this.runtimeError(e);
            }
            throw e;
        }
        try {
            spec.OnlyFollowersMove_ = spec.specEnum._q1;
        } catch (e) {
            if (e instanceof specException) {
                e = new specException("Failed to evaluate the initial value of variable \"OnlyFollowersMove\".", e);
                this.runtimeError(e);
            }
            throw e;
        }
        try {
            spec.RobotMotion_ = spec.specEnum._q1;
        } catch (e) {
            if (e instanceof specException) {
                e = new specException("Failed to evaluate the initial value of variable \"RobotMotion\".", e);
                this.runtimeError(e);
            }
            throw e;
        }
        try {
            spec.RobotType_ = spec.specEnum._q1;
        } catch (e) {
            if (e instanceof specException) {
                e = new specException("Failed to evaluate the initial value of variable \"RobotType\".", e);
                this.runtimeError(e);
            }
            throw e;
        }
        try {
            spec.SensorPresenceLeaderB_ = spec.specEnum._q1;
        } catch (e) {
            if (e instanceof specException) {
                e = new specException("Failed to evaluate the initial value of variable \"SensorPresenceLeaderB\".", e);
                this.runtimeError(e);
            }
            throw e;
        }
        try {
            spec.SensorPresenceLeaderG_ = spec.specEnum._q1;
        } catch (e) {
            if (e instanceof specException) {
                e = new specException("Failed to evaluate the initial value of variable \"SensorPresenceLeaderG\".", e);
                this.runtimeError(e);
            }
            throw e;
        }
        try {
            spec.SensorPresenceLeaderR_ = spec.specEnum._q1;
        } catch (e) {
            if (e instanceof specException) {
                e = new specException("Failed to evaluate the initial value of variable \"SensorPresenceLeaderR\".", e);
                this.runtimeError(e);
            }
            throw e;
        }
    }

    /**
     * Initializes the user interface, either when loading the page
     * or when resetting the simulation.
     */
    initUI() {


        // Apply SVG copies and moves, if not done so before.
        if (!this.svgCopiesAndMovesApplied) {
            this.svgCopiesAndMovesApplied = true;

            // Apply SVG copy declarations.


            // Apply SVG move declarations.

        }

        // Prepare SVG output.


        // Prepare SVG input.

    }

    /**
     * Updates the user interface based on the latest state of
     * the model. Is called at the end of each cycle.
     *
     * @throws {specException} In case of a runtime error caused by code
     *      generated from the CIF model.
     */
    updateUI() {
        // Apply CIF/SVG output mappings.

    }

    /**
     * Updates the values of the input variables. Other variables from the
     * state may not be accessed or modified.
     */
    updateInputs() {
        // Nothing is done here by default.
    }

    /** Logs a normal message. */
    log(message) {
        console.log(message);

    }

    /** Logs an warning message. */
    warning(message) {
        console.log(message);

    }

    /** Logs an error message. */
    error(message) {
        console.log(message);

    }

    /** Logs a runtime error of type specException. */
    runtimeError(e, isCause = false) {
        console.assert(e instanceof specException);
        if (isCause) {
            this.error("CAUSE: " + e.message);
        } else {
            this.error("ERROR: " + e.message);
        }
        if (e.cause) {
            this.runtimeError(e.cause, true);
        }
    }

    /**
     * Informs about the duration of a single execution.
     *
     * @param duration The duration of the execution, in milliseconds.
     * @param cycleTime The desired maximum duration of the execution, in
     *      milliseconds, or '-1' if not available.
     */
    infoExec(duration, cycleTime) {
        // Nothing is done here by default.
    }

    /**
     * Informs that an event will be or has been executed.
     *
     * @param idx The 0-based index of the event.
     * @param pre Whether the event will be executed ('true') or has
     *      been executed ('false').
     */
    infoEvent(idx, pre) {
        if (pre) {
            if (this.doTransitionOutput) spec.log(specUtils.fmt('Transition: event %s', spec.getEventName(idx)));
        } else {
            if (this.doStateOutput) spec.log('State: ' + spec.getStateText());
        }
    }

    /**
     * Informs that the code is about to be executed. For the
     * {@link #firstExec} the state has not yet been initialized, except for
     * {@link #time}.
     */
    preExec() {
        // Nothing is done here by default.
    }

    /** Informs that the code was just executed. */
    postExec() {
        this.updateUI();
    }

    /**
     * Returns the name of an event.
     *
     * @param idx The 0-based index of the event.
     * @return The name of the event.
     */
    getEventName(idx) {
        return this.EVENT_NAMES[idx];
    }

    /**
     * Returns a single-line textual representation of the model state.
     *
     * @return The single-line textual representation of the model state.
     */
    getStateText() {
        var state = specUtils.fmt('time=%s', spec.time);
        state += specUtils.fmt(', Configure=%s', specUtils.valueToStr(spec.Configure_));
        state += specUtils.fmt(', MoveStrategy=%s', specUtils.valueToStr(spec.MoveStrategy_));
        state += specUtils.fmt(', OnlyFollowersMove=%s', specUtils.valueToStr(spec.OnlyFollowersMove_));
        state += specUtils.fmt(', RobotMotion=%s', specUtils.valueToStr(spec.RobotMotion_));
        state += specUtils.fmt(', RobotType=%s', specUtils.valueToStr(spec.RobotType_));
        state += specUtils.fmt(', SensorPresenceLeaderB=%s', specUtils.valueToStr(spec.SensorPresenceLeaderB_));
        state += specUtils.fmt(', SensorPresenceLeaderG=%s', specUtils.valueToStr(spec.SensorPresenceLeaderG_));
        state += specUtils.fmt(', SensorPresenceLeaderR=%s', specUtils.valueToStr(spec.SensorPresenceLeaderR_));
        return state;
    }





    /**
     * Print output for all relevant print declarations.
     *
     * @param idx The 0-based event index of the transition, or '-2' for
     *      time transitions, or '-3' for the 'initial' transition.
     * @param pre Whether to print output for the pre/source state of the
     *      transition ('true') or for the post/target state of the
     *      transition ('false').
     * @throws {specException} In case of a runtime error caused by code
     *      generated from the CIF model.
     */
    printOutput(idx, pre) {
        // No print declarations.
    }

    /**
     * Informs that new print output is available.
     *
     * @param text The text being printed.
     * @param target The file or special target to which text is to be printed.
     *      If printed to a file, an absolute or relative local file system
     *      path is given. Paths may contain both '/' and '\\'
     *      as file separators. Use {@link specUtils#normalizePrintTarget}
     *      to normalize the path to use '/' file separators. There are two
     *      special targets: ':stdout' to print to the standard output stream,
     *      and ':stderr' to print to the standard error stream.
     */
    infoPrintOutput(text, target) {
        if (target == ':stdout') {
            spec.log(text);
        } else if (target == ':stderr') {
            spec.error(text);
        } else {
            var path = specUtils.normalizePrintTarget(target);
            spec.infoPrintOutput(path + ': ' + text, ':stdout');
        }
    }
}
