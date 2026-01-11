
module.exports = {
  LIST_USERS: '/api/users',
  USER_BY_ID: id => `/api/users/${id}`,
  CREATE_USER: '/api/users',
  UPDATE_USER: id => `/api/users/${id}`,
  PATCH_USER: id => `/api/users/${id}`
};
