# Sikanet - Network Information Tool

A simple Electron application for displaying network information including IP addresses, DNS, ping tests, and system information.

## Features

- **Network Information**: Display IP addresses, MAC addresses, and netmasks for all network interfaces
- **DNS Information**: Show DNS server information
- **Ping Testing**: Test connectivity to any host with customizable ping targets
- **System Information**: Display hostname, platform, architecture, uptime, and memory usage
- **Real-time Updates**: Auto-refresh every 30 seconds
- **Persian/Farsi Interface**: Right-to-left layout with Shabnam font
- **Compact Design**: 200x600px window perfect for monitoring

## Installation & Usage

### Development
```bash
npm install
npm run dev
```

### Building
```bash
# Build portable executable
npm run build:portable

# Build installer
npm run build:installer

# Build both
npm run dist
```

## Requirements

- Node.js
- Windows (for building)
- Network connectivity for DNS and ping tests

## Build Output

- **Portable**: `Sikanet-Network-Info-Portable.exe` - Single executable file, no installation required
- **Installer**: `Sikanet Network Info Setup.exe` - One-click installer with desktop shortcut

## Technical Details

- **Framework**: Electron
- **Styling**: Tailwind CSS
- **Font**: Shabnam (Rastikerdar)
- **Window Size**: 200x600 pixels
- **Auto-refresh**: 30 seconds

## Author

Developed by iyazdani.ir
