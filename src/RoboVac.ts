import TuyAPI from "tuyapi";
import { formatDataResponse } from "./functions";

/**
 * Options for the RobotVacuum class
 * @interface RobotVacuumOptions
 * @property {string} id - The ID of the vacuum
 * @property {string} key - The locak key of the vacuum
 * @property {string} ip - The IP address
 * @property {number} port - The port number, usually 6668
 * @property {number} version - The version of the vacuum
 * @property {boolean} issueRefreshOnPing - Whether to issue a refresh on ping
 * @property {boolean} issueRefreshOnConnect - Whether to issue a refresh on connect
 * @property {boolean} debug - Whether to console log debug messages
 */
interface RobotVacuumOptions {
  id: string;
  key: string;
  ip: string;
  port: number;
  version: number;
  issueRefreshOnPing: boolean;
  issueRefreshOnConnect: boolean;
  debug: boolean;
}

/**
 * Class for controlling a robot vacuum
 * @class RobotVacuum
 * @property {TuyAPI} device - The TuyAPI device
 * @property {boolean} isConnected - Whether the vacuum is connected
 * @property {{ dps: { [key: string]: any } }} statusResponse - The status response from the vacuum
 * @property {boolean} debug - Whether to console log debug messages
 * @method connect - Connect to the vacuum
 * @method disconnect - Disconnect from the vacuum
 * @method status - Return the current status of the vacuum
 * @method goHome - Return the vacuum to it's dock
 * @method ensureConnected - Ensure the vacuum is connected before sending commands
 * @constructor
 * @param {RobotVacuumOptions} options - The options for the vacuum
 * @returns {RobotVacuum}
 */
export class RobotVacuum {
  public device: TuyAPI;
  private isConnected: boolean = false;
  private statusResponse: { dps: { [key: string]: any } } = { dps: {} };
  private debug: boolean = false;

  constructor({ id, key, ip, port, version, issueRefreshOnPing, issueRefreshOnConnect, debug }: RobotVacuumOptions) {
    this.debug = debug;

    this.device = new TuyAPI({
      id,
      key,
      ip,
      port,
      version,
      issueRefreshOnPing,
      issueRefreshOnConnect,
    });

    this.device.on("connected", () => {
      if (this.debug) {
        console.log("✅ Connected to vacuum");
      }

      this.isConnected = true;
    });

    this.device.on("disconnected", () => {
      if (this.debug) {
        console.log("❌ Disconnected from vacuum");
      }

      this.isConnected = false;
    });

    this.device.on("error", error => {
      if (this.debug) {
        console.error("❌ Error occurred", error);
      }

      this.isConnected = false;
    });

    this.device.on("data", data => {
      this.statusResponse = data;
    });
  }

  /**
   * Connect to the vacuum, if not already connected, and wait for the first data event before proceeding
   * If issueRefreshOnPing is true and disconnect is not called, the vacuum will be pinged every 10s
   * @returns Promise<void>
   */
  async connect(): Promise<void> {
    if (this.isConnected) return;

    await this.device.connect();

    // Wait for the first `data` event before proceeding
    await new Promise<void>((resolve, reject) => {
      const timeout = setTimeout(() => reject(new Error("Connection timeout")), 10000); // 10s timeout

      const handleData = () => {
        clearTimeout(timeout); // Clear timeout once data arrives
        this.device.off("data", handleData); // Avoid memory leaks
        resolve(); // Connection is stable
      };

      this.device.on("data", handleData);
    });
  }

  /**
   *  Disconnect from the vacuum
   * @returns Promise<void>
   */
  async disconnect(): Promise<void> {
    if (!this.isConnected) return;

    return this.device.disconnect();
  }

  /**
   * Return the current status of the vacuum
   * @param raw Whether to return the raw response or a formatted one
   * @returns
   */
  async status(raw = false): Promise<{ [key: string]: any }> {
    if (!this.isConnected) {
      throw new Error("Not connected to vacuum");
    }

    return formatDataResponse(this.statusResponse, raw);
  }

  /**
   * Return the vacuum to it's dock
   * @returns Promise<void>
   */
  async goHome(): Promise<void> {
    await this.ensureConnected();
    await this.device.set({ dps: 101, set: true });
  }

  /**
   * Ensure the vacuum is connected before sending commands
   * @returns Promise<void>
   */
  private async ensureConnected(): Promise<void> {
    if (!this.isConnected) {
      await this.connect();
    }
  }
}
