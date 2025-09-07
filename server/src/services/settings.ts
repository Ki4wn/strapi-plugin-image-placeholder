'use strict';

import pluginId from '../plugin-id';

import type { Core } from '@strapi/strapi';

const settings = ({ strapi }: { strapi: Core.Strapi }) => ({
  get: () => strapi.config.get(`plugin::${pluginId}`),

  set: (settings: { size: number }) => strapi.config.set(`plugin::${pluginId}`, settings),
});

export default settings;
