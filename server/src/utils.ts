'use strict';

import pluginId from './plugin-id';

import * as mimeTypes from 'mime-types';

import type { Core } from '@strapi/strapi';

export const canGeneratePlaceholder = (file: any) => {
  if (!file.mime) {
    // Only lookup the mime if file lacks the prop.
    const lookedUpMime = mimeTypes.lookup(file.name);
    if (lookedUpMime) {
      // lookedUpMime can return false if it failed to match
      file.mime = lookedUpMime;
    }
  }

  return file.mime?.startsWith('image/') && file.url;
};

export const getService = (strapi: Core.Strapi, service: string) =>
  strapi.plugin(pluginId).service(service);
