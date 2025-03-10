import { DPSObject } from "tuyapi";

export function formatDataResponse(data: DPSObject, raw: boolean = false) {
  if (raw) {
    return data;
  }

  return {
    "Play/Pause": data.dps["1"],
    Direction: data.dps["3"],
    "Work Mode": data.dps["5"],
    "Go Home": data.dps["101"],
    "Clean Speed": data.dps["102"],
    "Find Robot": data.dps["103"],
    "Battery Level": data.dps["104"],
    "Error Code": data.dps["106"],
  };
}
