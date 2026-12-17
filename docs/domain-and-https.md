# GharBata – Domain, HTTPS and Reverse Proxy

## 1. Overview

GharBata is publicly accessible through a DuckDNS domain.

Caddy is used as the reverse proxy and HTTPS server. It automatically obtains and renews TLS certificates through Let's Encrypt.

## 2. Domain Configuration

The project uses the following domain:

**https://gharbata.duckdns.org**

DuckDNS provides domain-to-public-IP mapping for the EC2 instance.

When the EC2 public IP changes, the DuckDNS record must be updated to point to the new IP address.

## 3. HTTPS Configuration

Caddy manages HTTPS certificates automatically.

The configuration provides:

- Automatic TLS certificate acquisition.
- HTTPS connections.
- Automatic certificate renewal.
- HTTP-to-HTTPS redirection.

Let's Encrypt is the certificate authority used for TLS certificates.

## 4. Reverse Proxy Architecture

Caddy receives external web traffic and forwards requests to the frontend service.

Nginx serves the React application and proxies API and WebSocket requests to the backend.

The request flow is:

1. User accesses the GharBata domain.
2. DuckDNS resolves the domain to the EC2 public IP.
3. Caddy receives the HTTPS request.
4. Caddy forwards traffic to the frontend Nginx container.
5. Nginx serves frontend content or forwards backend requests.
6. The backend processes API requests.

## 5. Security Benefits

- HTTPS encrypts traffic between users and the application.
- TLS certificates are automatically managed.
- The reverse proxy provides a single public entry point.
- Backend application traffic is handled through internal Docker networking.

## 6. Result

DuckDNS, Caddy and Let's Encrypt provide a publicly accessible HTTPS endpoint for GharBata without requiring a separately purchased domain or manually managed TLS certificates.
