# Module Federation with Zephyr Cloud

This project demonstrates the integration of **Zephyr Cloud** with **Module Federation** using Rsbuild and React.

## Zephyr Cloud Integration

The Zephyr Cloud integration was configured in a simple and automatic way:

### 1. Plugin Installation

```bash
pnpm add -D zephyr-rsbuild-plugin
```

### 2. Configuration

The `zephyr-rsbuild-plugin` was added to the `rsbuild.config.ts` file in each application (provider and consumer).

### 3. Authentication

On the first build execution, Zephyr requests authentication via browser. After login, credentials are stored locally.

### 4. Automatic Deployment

Each build automatically executes:

- Upload of assets to Zephyr's edge
- Generation of federation manifest
- Deployment to public URLs

### Provider

- Exposes the `Button` component
- URL: https://eduardo-mota-1-mf-react-rsbuild-provider-em-chall-e64ee920d-ze.zephyrcloud.app

### Consumer

- Consumes the `Button` component from the provider
- URL: https://eduardo-mota-2-mf-react-rsbuild-consumer-em-chall-94b757383-ze.zephyrcloud.app

## Commands

```bash
# Install dependencies
pnpm install

# Development
pnpm dev

# Build
pnpm build
```

## Structure

- `/provider` - Application that exposes components
- `/consumer` - Application that consumes remote components
