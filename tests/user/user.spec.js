// const { test, expect } = require('@playwright/test');
// const UserService = require('../../src/services/user/user.service');
//const UserMock = require('../../src/services/user/user.mock');
import { test,expect } from"@playwright/test";
import {UserService} from "../../src/services/user/user.service.js"

const createPayload = require('../../src/data/user/createUser.json');
const updatePayload = require('../../src/data/user/updateUser.json');
const patchPayload = require('../../src/data/user/patchUser.json');

test('POST create user', async ({ request }) => {
  const userService = new UserService(request);
  //const userMock = new UserMock();
  // if (process.env.USE_MOCK === 'true') {
  //   await userMock.mockCreateUser(request);
  // }

  const response = await userService.createUser(createPayload);
  const body = await response.json();
  expect(response.status()).toBe(201);
  expect(body.id).toBeTruthy();
});

test('PUT update user', async ({ request }) => {
  const userService = new UserService(request);

  const response = await userService.updateUser(2, updatePayload);
  const body = await response.json();

  expect(response.status()).toBe(200);
  expect(body.job).toBeDefined();
});

test('PATCH patch user', async ({ request }) => {
  const userService = new UserService(request);

  const response = await userService.patchUser(2, patchPayload);
  const body = await response.json();

  expect(response.status()).toBe(200);
  expect(body.job).toBe('Lead QA');
});
