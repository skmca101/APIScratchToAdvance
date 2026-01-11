import {BaseApiService} from "../../core/base/baseApi.service.js"
import {
  LIST_USERS, 
  USER_BY_ID, 
  CREATE_USER, 
  UPDATE_USER, 
  PATCH_USER
 } from './user.endpoints.js';

export class UserService extends BaseApiService {
  constructor(request) {
    super(request);
    console.log('BaseApiService runtime:', BaseApiService);
  }
  // GET
  getUsers() {
    return this.get(LIST_USERS);
  }

  getUserById(id) {
    return this.get(USER_BY_ID(id));
  }

  // POST
  createUser(payload) {
    return this.post(CREATE_USER, payload);
  }

  // PUT
  updateUser(id, payload) {
    return this.put(UPDATE_USER(id), payload);
  }

  // PATCH
  patchUser(id, payload) {
    return this.patch(PATCH_USER(id), payload);
  }
}





