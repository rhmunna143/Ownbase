<div align="center">

<img src="public/favicon.ico" alt="Ownbase Logo" width="76" height="76" />

# Ownbase

### Turn any Windows 10/11 PC into a 24/7 Bare-Metal Cloud Server & Private PaaS — Zero Docker, Zero WSL2

[![Version](https://img.shields.io/badge/version-0.1.0-blue.svg)](package.json)
[![Platform](https://img.shields.io/badge/platform-Windows%2010%20%2F%2011%20x64-0078D6.svg?logo=windows)]()
[![Architecture](https://img.shields.io/badge/architecture-Bare--Metal%20Native-10b981.svg)]()
[![Website & Docs](https://img.shields.io/badge/docs-ownbase.rabbihaque.dev-06b6d4.svg)](https://ownbase.rabbihaque.dev/)
[![Walkthrough Video](https://img.shields.io/badge/YouTube-Walkthrough%20Video-FF0000.svg?logo=youtube)](https://youtu.be/uD71oP01_40)
[![Presentation Slides](https://img.shields.io/badge/Google%20Slides-Presentation%20Deck-F4B400.svg?logo=googleslides)](https://docs.google.com/presentation/d/17-O5Px0_k-yWhcVpF01SSZy6kXYQyjtmzfEt5k72LhM/edit?usp=sharing)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE.md)

**[Live Website & Docs](https://ownbase.rabbihaque.dev/)** &bull; **[Full Walkthrough Video](https://youtu.be/uD71oP01_40)** &bull; **[Presentation Slides](https://docs.google.com/presentation/d/17-O5Px0_k-yWhcVpF01SSZy6kXYQyjtmzfEt5k72LhM/edit?usp=sharing)** &bull; **[Interactive Docs Portal](https://ownbase.rabbihaque.dev/docs.html)** &bull; **[GitHub Releases](https://github.com/rhmunna143/ownbase/releases)**

<br />

<img src="docs/screenshots/dashboard-overview.png" alt="Ownbase Desktop Dashboard Overview" width="100%" />

</div>

---

## 🎥 Video Walkthrough

Watch the full end-to-end walkthrough of **Ownbase** running natively on Windows bare metal — covering 9-step bootstrap self-diagnosis, 1-click native services, dynamic Caddy wildcard subdomains, Tailscale mobile access, HTTP 206 4K video streaming, Photos & Memories, MinIO S3, and offline Hermes 3 AI:

> **Full Walkthrough on YouTube:** [https://youtu.be/uD71oP01_40](https://youtu.be/uD71oP01_40)
>
> **Presentation Slide Deck:** [Google Slides Presentation](https://docs.google.com/presentation/d/17-O5Px0_k-yWhcVpF01SSZy6kXYQyjtmzfEt5k72LhM/edit?usp=sharing)
>
> **Interactive Web Showcase & Docs:** [https://ownbase.rabbihaque.dev](https://ownbase.rabbihaque.dev)

---

## 🌟 Overview

**Ownbase** is a standalone, bare-metal server orchestration platform engineered natively for Microsoft Windows. Inspired by 1Panel, CasaOS, and Coolify, Ownbase eliminates the heavy CPU, disk I/O, and 1.5–2.5 GB RAM overhead of Linux virtual machines, Docker Desktop licensing, and WSL2 layers.

Instead, Ownbase executes **100% native Win32 executables** directly on your Windows hardware. It combines an embedded **PostgreSQL 16** cluster, a **Win32 Job Object Process Supervisor** (`ownbase-jobhost.exe`), dynamic **Caddy v2.8 Reverse Proxy**, and **Tailscale WireGuard Mesh VPN** — accessible locally via the Electron desktop shell or remotely from any phone, tablet, or browser.

---

## 📸 Visual Tour

| Subsystem | Preview |
| :--- | :--- |
| **Installed Native Services**<br/>Supervises `caddy.exe`, `filebrowser.exe`, `ollama.exe`, `minio.exe`, `syncthing.exe`, and ConPTY Web Terminal inside Win32 Job Objects. | <img src="docs/screenshots/installed-services.png" alt="Installed Native Services" width="520" /> |
| **1-Click Native App Store**<br/>Deploy Redis, PocketBase, Syncthing, Tailscale VPN, Node.js, Python FastAPI/Flask, or upload custom `.exe` apps. | <img src="docs/screenshots/app-store.png" alt="1-Click Native App Store" width="520" /> |
| **LAN & Tailscale Remote Gateway**<br/>One-click access across Wi-Fi LAN (`192.168.x.x`) and WireGuard Tailscale (`100.x.y.z`) with `*.nip.io` wildcard routing. | <img src="docs/screenshots/remote-tailscale-hub.png" alt="LAN and Tailscale Remote Hub" width="520" /> |
| **Photos & Memories Hub**<br/>Private chronological photo & video gallery with smartphone uploads, filters, and favorite starring. | <img src="docs/screenshots/photos-memories.png" alt="Photos and Memories Gallery" width="520" /> |
| **HTTP 206 Byte-Range Streaming**<br/>Seek smoothly to any timestamp in multi-gigabyte 1080p/4K `.mkv` and `.mp4` videos on desktop or mobile. | <img src="docs/screenshots/video-streaming.png" alt="HTTP 206 Video Streaming" width="520" /> |
| **Local AI Hub (Hermes 3 8B)**<br/>100% offline LLM inference powered by native `ollama.exe` with OpenAI-compatible `POST /v1/chat/completions`. | <img src="docs/screenshots/ai-hub.png" alt="Local AI Inference Hub" width="520" /> |
| **MinIO S3 Object Storage**<br/>High-speed Amazon S3-compatible buckets stored directly on local Windows NTFS drives. | <img src="docs/screenshots/minio-s3.png" alt="MinIO S3 Object Storage" width="520" /> |
| **PostgreSQL 16 & AES-256 Backups**<br/>Loopback-isolated PostgreSQL cluster with read-only table inspection, RBAC audit logs, and encrypted `.ownbase.bak` snapshots. | <img src="docs/screenshots/postgres-explorer.png" alt="PostgreSQL 16 Explorer" width="520" /> |
| **Audited ConPTY Web Terminal**<br/>Interactive `ROOT`-protected Windows PowerShell terminal over authenticated WebSocket sessions. | <img src="docs/screenshots/web-terminal.png" alt="Ownbase ConPTY Web Terminal" width="520" /> |

<details>
<summary><strong>🎬 Expand Live Animated GIF Captures (core, web, files, photos, ai, s3)</strong></summary>

* **Core Desktop Dashboard & Services**: [docs/gifs/core soft.gif](docs/gifs/core%20soft.gif)
* **Web Portal & Remote Access**: [docs/gifs/web.gif](docs/gifs/web.gif)
* **File Manager & 4K Streaming**: [docs/gifs/files.gif](docs/gifs/files.gif)
* **Photos & Memories Timeline**: [docs/gifs/photos.gif](docs/gifs/photos.gif)
* **Local AI Hub (Hermes 3)**: [docs/gifs/ai.gif](docs/gifs/ai.gif)
* **MinIO S3 Storage Console**: [docs/gifs/s3.gif](docs/gifs/s3.gif)

</details>

---

## 🏗️ Architecture

```mermaid
flowchart TD
    subgraph Clients["Access Clients"]
        DesktopApp["Ownbase Desktop App (Electron)"]
        MobilePhone["Mobile Device (iOS / Android Browser via Tailscale)"]
        RemotePC["Remote Workstation (Anywhere via Tailscale Mesh)"]
    end

    subgraph IngressGateway["Edge Ingress (Caddy v2.8)"]
        ReverseProxy["Dynamic Reverse Proxy & Wildcard Router (:80 / :443, Admin :2019)"]
    end

    subgraph NativeSupervisedEngine["Native Supervised Engine (Win32 Job Objects)"]
        WebApi["Ownbase REST API Gateway & Daemon (127.0.0.1:3001)"]
        NextDashboard["Static Dashboard & Management Web App"]
        Postgres["Embedded PostgreSQL 16 Cluster (127.0.0.1:5432)"]
        FileBrowser["FileBrowser + RFC 7233 Byte-Range Engine (127.0.0.1:8080)"]
        PhotosService["Photos & Memories Timeline Service (:3001/photos)"]
        Ollama["Ollama Local AI Inference Hub (127.0.0.1:11434)"]
        Minio["MinIO S3 Object Storage (127.0.0.1:9000)"]
        Tailscale["Tailscale WireGuard Mesh (tailscale.exe)"]
    end

    DesktopApp -->|Local HTTP Loopback| WebApi
    MobilePhone -->|Tailscale CGNAT 100.x.y.z:80| IngressGateway
    RemotePC -->|Tailscale 100.x.y.z:80| IngressGateway

    IngressGateway -->|/* Catch-All & Web Dashboard| WebApi
    IngressGateway -->|/api/* Web API Bridge| WebApi
    IngressGateway -->|files.* Subdomain| FileBrowser
    IngressGateway -->|photos.* Subdomain| WebApi
    IngressGateway -->|ai.* Subdomain| Ollama
    IngressGateway -->|s3.* Subdomain| Minio

    WebApi --> Postgres
    WebApi --> NextDashboard
    WebApi --> PhotosService
```

---

## ✨ Key Features

- **Zero Virtualization Overhead**: Runs natively on Windows 10/11 without Docker Desktop, Hyper-V, or WSL2. Base daemon memory sits under 150 MB and cold-boots in under 2 seconds.
- **Dual Distribution Modes**:
  - **NSIS Installer (`Ownbase-Setup-0.1.0.exe`)**: Registers a persistent Windows Service (`NT SERVICE\Ownbase`), installs desktop shortcuts, and applies firewall rules automatically.
  - **Portable Executable (`Ownbase-Portable-0.1.0.exe`)**: Zero-install, zero-registry-write binary storing all state cleanly inside an adjacent `./data/` directory.
- **Win32 Job Object Sandboxing (`ownbase-jobhost.exe`)**: Enforces hard RAM/CPU limits, exponential crash backoff, circuit breakers, and zero-zombie recursive process cleanup.
- **Remote & Mobile Access over Tailscale VPN**: Reach your PC securely from cellular networks or remote Wi-Fi using `http://100.x.y.z/` and wildcard `*.nip.io` URLs without router port forwarding.
- **Embedded PostgreSQL 16 + Prisma Migrations**: Automatically initializes (`initdb`) with `scram-sha-256` auth, Windows DPAPI secret storage, stale PID recovery, and read-only SQL table inspection.
- **PathGuard & HTTP 206 Media Streaming**: Confines file access against traversal/ADS attacks while streaming multi-GB `.mkv` / `.mp4` videos smoothly to phones via RFC 7233 byte-range requests.
- **RBAC Security & AES-256-GCM Backups**: Argon2id password hashing, JWT + rotating refresh tokens, `ROOT`/`OPERATOR`/`READ_ONLY` roles, audit logs, and encrypted `.ownbase.bak` snapshots.
- **24/7 Power Persistence & System Tray**: Prevents sleep (`SetThreadExecutionState` / `powerSaveBlocker`) so servers keep running with laptop lids closed, and minimizes neatly to the tray.
- **Contract-Driven OpenAPI 3.0**: Auto-generated OpenAPI spec at `GET /api/v1/openapi.json` and version/system diagnostics at `GET /api/v1/system/about`.

---

## 📦 Supervised Native Services

| Service | Executable | Port | Local Address | Tailscale / Remote URL | Description |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Server Gateway Hub** | `Daemon / Gateway` | `3001` (Loopback) | `http://localhost/` | `http://100.x.y.z/` | Main control dashboard & REST gateway |
| **Caddy Reverse Proxy** | `caddy.exe` | `80`, `443` (`:2019` Admin) | `proxy.localhost` | `http://100.x.y.z/` | Dynamic reverse proxy & forward auth ingress |
| **FileBrowser Storage** | `filebrowser.exe` | `8080` (Loopback) | `files.localhost` | `http://files.<IP>.nip.io` | Cloud drive with HTTP 206 byte-range streaming |
| **Photos & Memories** | `Web API Engine` | `3001` (Loopback) | `photos.localhost` | `http://photos.<IP>.nip.io` | Timeline photo/video gallery & mobile backup |
| **PostgreSQL 16** | `postgres.exe` | `5432` (Loopback) | `127.0.0.1:5432` | Loopback only | Relational database cluster (`scram-sha-256`) |
| **Ollama AI Hub** | `ollama.exe` | `11434` (Loopback) | `ai.localhost` | `http://ai.<IP>.nip.io` | Local LLM inference server (Hermes 3, Llama 3) |
| **MinIO S3 Storage** | `minio.exe` | `9000` (Loopback) | `s3.localhost` | `http://s3.<IP>.nip.io` | High-speed S3-compatible object buckets |
| **Syncthing Sync** | `syncthing.exe` | `8384` (Loopback) | `syncthing.localhost` | Mesh / Local | Continuous encrypted P2P folder sync |

---

## 🌐 Remote Access with Tailscale VPN

1. **Connect Devices**: Install Tailscale on your Windows PC and your iPhone/Android phone, signed into the same Tailscale account.
2. **Allow Tailscale Traffic in Windows Defender**: Windows classifies the Tailscale virtual adapter under the `Public` network profile. Allow inbound web ports across `-Profile Any`:

```powershell
# Run in PowerShell as Administrator:
New-NetFirewallRule -Name "Ownbase-Tailscale-Inbound" `
    -DisplayName "Ownbase Tailscale Remote Access" `
    -Description "Allows inbound web traffic from Tailscale WireGuard mesh devices (100.64.0.0/10)" `
    -Direction Inbound `
    -Protocol TCP `
    -LocalPort 80, 443, 3000, 3001, 8080 `
    -RemoteAddress 100.64.0.0/10 `
    -Action Allow `
    -Profile Any
```

3. **Connect from Mobile**: Open your mobile browser and go to `http://<your-pc-tailscale-ip>/` (for example, `http://100.84.32.40/`) or open sub-apps via `http://files.<IP>.nip.io` and `http://photos.<IP>.nip.io`.

---

## 📥 Releases & Building from Source

Prebuilt binaries and SHA-256 verification manifests are output into `release/`:

| Package Type | File Name | Description |
| :--- | :--- | :--- |
| **Windows Setup Installer** | `Ownbase-Setup-0.1.0.exe` | NSIS wizard installer with Windows Service setup, shortcuts, and firewall rules. |
| **Standalone Portable** | `Ownbase-Portable-0.1.0.exe` | Self-contained portable binary using `./data/` with zero registry writes. |

### Build from Source (Windows x64)

```powershell
# 1. Clone repository
git clone https://github.com/rhmunna143/ownbase.git
cd ownbase

# 2. Install dependencies and generate Prisma client
npm install
npm run prisma:generate

# 3. Package both NSIS Setup & Portable executables into release\
npm run dist:all
```

Or run the bundled PowerShell / Batch build helpers directly: `.\build-all.ps1`, `.\build-installer.ps1`, or `.\build-portable.ps1`.

---

## 🔧 Troubleshooting

- **Mobile Tailscale Connection Timeout**: Ensure the Windows Defender inbound rule uses `-Profile Any` and permits `100.64.0.0/10` (Tailscale's virtual adapter defaults to `Public` profile).
- **Portable Asset Errors (`index.html / js not found`)**: Fixed by serving all Next.js static dashboard assets through Ownbase's loopback HTTP daemon (`http://127.0.0.1:3001`) with active TCP readiness polling rather than Chromium `file://`.
- **Port 80 Conflict**: Disable Windows IIS if running via elevated prompt: `net stop w3svc`.

See the complete [Troubleshooting & Technical Docs](https://ownbase.rabbihaque.dev/docs.html) for detailed guides.

---

## 👤 Developer & Links

- **Lead Developer**: **rhmunna143**
- **Email**: [rhmunna19@gmail.com](mailto:rhmunna19@gmail.com)
- **Website & Documentation**: [https://ownbase.rabbihaque.dev](https://ownbase.rabbihaque.dev)
- **Walkthrough Video**: [https://youtu.be/uD71oP01_40](https://youtu.be/uD71oP01_40)
- **Presentation Slides**: [Google Slides Deck](https://docs.google.com/presentation/d/17-O5Px0_k-yWhcVpF01SSZy6kXYQyjtmzfEt5k72LhM/edit?usp=sharing)
- **GitHub Repository**: [https://github.com/rhmunna143/ownbase](https://github.com/rhmunna143/ownbase)

---

## 📄 License

This project is licensed under the [MIT License](LICENSE.md).
