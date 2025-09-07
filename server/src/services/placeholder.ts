import { getPlaiceholder } from 'plaiceholder';
import { getService } from '../utils';
import type { Core } from '@strapi/strapi';

const placeholder = ({ strapi }: { strapi: Core.Strapi }) => ({
  async generate(url: string) {
    try {
      const settings = getService(strapi, 'settings').get();
      const response = await fetch(url);
      const buffer = await response.arrayBuffer();
      const { base64 } = await getPlaiceholder(Buffer.from(buffer), settings);
      return base64;
    } catch (e) {
      strapi.log.error(e);
      return null;
    }
  },
});

export default placeholder;
