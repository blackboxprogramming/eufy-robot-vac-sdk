const { formatDataResponse } = require("./dist/functions");
const { RobotVacuum } = require("./dist/RoboVac");
const dotenv = require("dotenv");
dotenv.config();

const roboVac = new RobotVacuum({
  id: process.env.DEVICE_ID,
  key: process.env.LOCAL_KEY,
  ip: process.env.DEVICE_IP,
  port: process.env.DEVICE_PORT,
  version: 3.5,
  issueRefreshOnPing: true,
  issueRefreshOnConnect: true,
  debug: true,
});

/**
 * This demo connects to the device and updates the status every 10 seconds.
 */
async function updatesOnInterval() {
  await roboVac.connect();

  roboVac.device.on("data", data => {
    console.log(formatDataResponse(data, true));
  });
}

/**
 * This demo connects to the device and gets the status, then disconnects.
 */
async function getStatus() {
  await roboVac.connect();
  console.log(await roboVac.status(true));
  await roboVac.disconnect();
}
