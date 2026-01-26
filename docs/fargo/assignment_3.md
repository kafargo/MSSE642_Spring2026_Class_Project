# Assignment 3: Kali Linux and Metasploitable Test

## Overview

This assignment demonstrates the successful setup and configuration of a penetration testing environment using Kali Linux and Metasploitable 2. The environment was configured to practice ethical hacking techniques in a controlled and safe manner. metasploit was used to perform a port scan on the the metasploitable VM.

## Objectives

1. Verify network connectivity between systems
2. Perform basic reconnaissance using Nmap
3. Document the complete process

## Deliverables

### 1. Both Systems Running Simultaneously

![Kali and Metasploitable Running Together](../../img/fargo/fargo_kali_and_metasploitable_running.png)

**Figure 1:** Both virtual machines (Kali Linux attacker and Metasploitable target) running simultaneously, demonstrating the complete penetration testing lab environment.

**Environment Status:**

- Kali Linux: Operational (Attacker Machine)
- Metasploitable: Operational (Target Machine)
- Network connectivity: Established
- Ready for security testing exercises

### 2. Starting metasploite

![Metasploitable Running](../../img/fargo/fargo_metasploitable_running.png)

**Figure 2:** Running metasploite in the terminal on the kali machine

### 3. Network Reconnaissance - metasploite port scan

![Nmap Port Scan Results](../../img/fargo/fargo_metasploitable_port_scan.gif)

**Figure 5:** Comprehensive metasploite port scan performed from Kali Linux against the Metasploitable target machine, showing various open ports and running services.

**Port Scan Findings:**
The metasploite scan revealed multiple open ports and services on the Metasploitable target, including:

- Port 21 (FTP)
- Port 22 (SSH)
- Port 23 (Telnet)
- Port 25 (SMTP)
- Port 80 (HTTP)
- Port 139/445 (SMB)
- And various other vulnerable services

**Scan Configuration:**
Metasploit's port scanner was setup to only scan about teh first 1000 ports rather than all 65,535 possible ports. This is a deliberate trade-off between:

- **Speed:** Scanning 1000 ports is significantly faster than a full port scan
- **Efficiency:** The most common services typically run on well-known ports
- **Coverage:** The top 1000 ports capture the vast majority of running services

**To perform a comprehensive scan of all ports**, the following command can be used:

```
use auxiliary/scanner/portscan/tcp
set PORTS 1-65535
set RHOSTS <target_ip>
run
```

**Analysis:**
The scan demonstrates that Metasploitable is properly configured with numerous intentionally vulnerable services running, making it an ideal target for practicing penetration testing techniques. The default 1000-port scan is sufficient for initial reconnaissance and identifying the primary attack surface.

## Technical Details

### Network Configuration

Both virtual machines were configured to communicate on the same network segment:

- **Kali Linux IP:** [Dynamically assigned via DHCP]
- **Metasploitable IP:** [Scanned and identified via metasploite]
- **Network Mode:** Bridged/NAT configuration
- **Connectivity:** Successfully established bidirectional communication

### Tools Used

1. **Metaspoite** - Network discovery and port scanning
2. **VirtualBox/UTE** - Virtualization platform
3. **ZSH** - Enhanced terminal shell

## Key Learnings

1. **Virtual Environment Setup:** Successfully configured an isolated penetration testing lab using virtualization technology
2. **Network Discovery:** Practiced basic reconnaissance using metasploite to identify open ports and services
3. **Security Testing Foundation:** Established the infrastructure necessary for ethical hacking exercises
4. **Documentation:** Captured screenshots and documented the entire setup process

## Security Considerations

- All systems are isolated in virtual machines
- Metasploitable is intentionally vulnerable and should never be exposed to untrusted networks
- The environment is for educational purposes only
- All activities are conducted in a controlled, legal, and ethical manner
