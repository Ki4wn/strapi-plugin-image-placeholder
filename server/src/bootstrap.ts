import type { Core } from '@strapi/strapi';
import { getService, canGeneratePlaceholder } from './utils';

const bootstrap = ({ strapi }: { strapi: Core.Strapi }) => {
  const generatePlaceholder = async (event) => {
    const { data, where } = event.params;

    if (!data.url || !data.mime) {
      // If the returned data is missing a url or mime property (probably because we're doing an update)
      // then we'll need to pull these values from the upload.file plugin and merge them in.
      const file = await strapi.entityService.findOne('plugin::upload.file', where.id);
      data.url = data.url ?? file.url;
      data.mime = data.mime ?? file.mime;
    }

    if (!canGeneratePlaceholder(data)) return;
    data.placeholder = await getService(strapi, 'placeholder').generate(data.url);
  };

  strapi.db.lifecycles.subscribe({
    models: ['plugin::upload.file'],
    beforeCreate: generatePlaceholder,
    beforeUpdate: generatePlaceholder,
  });
  // bootstrap phase
};

export default bootstrap;
