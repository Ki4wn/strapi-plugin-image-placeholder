import type { Core } from '@strapi/strapi';

// Example helper to enable and configure the Image Placeholder plugin
// Copy this into your Strapi app's `config/plugins.ts` and adjust as needed.

export default ({ env }: { env: Core.Env }) => ({
  // ...other plugins

  placeholder: {
    enabled: true,
    config: {
      // Required: integer 4–64 (passed to `plaiceholder`)
      size: 8,
    },
  },
});

