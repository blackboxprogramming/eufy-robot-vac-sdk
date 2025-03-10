export enum CleanSpeed {
  STANDARD = "Standard",
  BOOST_IQ = "Boost_IQ",
  MAX = "Max",
  NO_SUCTION = "No_suction",
}

export const ErrorCode = {
  0: "no_error",
  1: "Stuck_5_min",
  2: "Crash_bar_stuck",
  3: "sensor_dirty",
  4: "N_enough_pow",
  5: "Wheel_stuck",
  6: "S_brush_stuck",
  7: "Fan_stuck",
  8: "R_brush_stuck",
};

export enum WorkStatus {
  RUNNING = "Running", // Cleaning
  STAND_BY = "standby", // Not in the dock, paused
  SLEEPING = "Sleeping", // Not in the dock - goes into this state after being paused for a while
  CHARGING = "Charging", // In the dock, charging
  COMPLETED = "completed", // In the dock, full charged
  RECHARGE_NEEDED = "Recharge", // Going home because battery is depleted or home was pressed
}

export enum Direction {
  FORWARD = "forward",
  BACKWARD = "back",
  LEFT = "left",
  RIGHT = "right",
}

export enum WorkMode {
  AUTO = "auto",
  SMALL_ROOM = "SmallRoom",
  SPOT = "Spot",
  EDGE = "Edge",
  NO_SWEEP = "Nosweep",
}

export interface StatusResponse {
  devId: string;
  dps: {
    "1": boolean;
    "2": boolean;
    "3": string;
    "5": string;
    "15": string;
    "101": boolean;
    "102": string;
    "103": boolean;
    "104": number;
    "106": string;
  };
}

export const values = {
  PLAY_PAUSE: "2",
  DIRECTION: "3",
  WORK_MODE: "5",
  WORK_STATUS: "15",
  GO_HOME: "101",
  CLEAN_SPEED: "102",
  FIND_ROBOT: "103",
  BATTERY_LEVEL: "104",
  ERROR_CODE: "106",
  DURATION: "109" // Duration of cleaning in seconds, updates every 1 minute
};
