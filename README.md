# Eufy Robot Vac SDK

Node.js library for controlling Eufy robot vacuums through the Tuya API.

## Features
- Conversion between DPS values and human-readable states
- Control the vacuum (start, stop, pause, return to base, find)
- Send the vacuum home
- Get the current state of the vacuum (battery level, status, error code, etc.)

## Pre-requisites
You will need to have the local key, device ID and local IP address of your robot vacuum. 

These can be found by running the [eufy-clean-local-key-grabber](https://github.com/Rjevski/eufy-clean-local-key-grabber) repository with your username and password.

For finding the local IP, run an app like Fing on your phone and look for a device with port 6668 open (this is likely the port the vacuum uses for local communication).

## Installation

```bash
git clone https://github.com/dmdboi/eufy-robot-vac-sdk.git
cd eufy-robot-vac-sdk
npm install
npm run build
```

## Usage

```javascript
node demo.js
```

## Shoutouts

This library wouldn't be possible without the work of the following repositories:

- [eufy-clean-local-key-grabber](https://github.com/Rjevski/eufy-clean-local-key-grabber)
- [tuyapi](https://github.com/codetheweb/tuyapi)
- [eufy-robovac](https://github.com/apexad/eufy-robovac)