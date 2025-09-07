'use strict';

import * as yup from 'yup';

const schema = yup.object({
  size: yup.number().min(4).max(64).required(),
});

export default schema;
