import schema from './schema';

export default {
  default: {},
  validator: async (config) => schema.validate(config),
};
