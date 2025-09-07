import type { Core } from '@strapi/strapi';

const register = ({ strapi }: { strapi: Core.Strapi }) => {
  if (!strapi.plugin('upload')) {
    return strapi.log.warn(
      '[image-placeholder] The "upload" plugin is not installed. The "image-placeholder" plugin requires the "upload" plugin to be installed and enabled.'
    );
  }
  const fileCT = strapi.contentType('plugin::upload.file');
  fileCT.attributes.placeholder = {
    type: 'text', // or "text" if you expect long content
    configurable: false, // optional: hide from CT Builder since it's a plugin CT
  };
  strapi.log.info('[image-placeholder] extended plugin::upload.file with "placeholder"');
};

export default register;
