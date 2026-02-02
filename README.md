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

**Important Note**: In the consumer, `withZephyr()` is configured conditionally to only run in production builds. This prevents Zephyr from overriding the local development URLs, allowing the consumer to fetch from `http://localhost:3000` during development:

```typescript
plugins: [
  // ... other plugins
  ...(isProd ? [withZephyr()] : []),
];
```

This approach ensures:

- **Development**: Consumer connects to local provider at `localhost:3000`
- **Production/Build**: Zephyr Cloud manages deployments and URLs automatically

**CORS Configuration**: The provider has CORS headers configured to allow cross-origin requests during development:

```typescript
server: {
  port: 3000,
  headers: {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "*",
  },
}
```

This is necessary for Module Federation to work properly when the consumer (port 2000) fetches the manifest and components from the provider (port 3000).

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
