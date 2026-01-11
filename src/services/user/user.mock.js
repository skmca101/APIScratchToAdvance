// class UserMock {
//   async mockGetUsers(request) {
//     await request.route('**/api/users', route =>
//       route.fulfill({
//         status: 200,
//         contentType: 'application/json',
//         body: JSON.stringify({
//           data: [{ id: 1, name: 'Mock User' }]
//         })
//       })
//     );
//   }
// }

// module.exports = UserMock;

class UserMock {

  async mockCreateUser(request) {
    await request.route('**/api/users', route =>
      route.fulfill({
        status: 201,
        body: JSON.stringify({
          id: 101,
          name: 'Mock Raja',
          job: 'QA Engineer'
        })
      })
    );
  }

  async mockUpdateUser(request) {
    await request.route('**/api/users/*', route =>
      route.fulfill({
        status: 200,
        body: JSON.stringify({
          name: 'Mock Updated',
          job: 'Senior QA'
        })
      })
    );
  }

  async mockPatchUser(request) {
    await request.route('**/api/users/*', route =>
      route.fulfill({
        status: 200,
        body: JSON.stringify({
          job: 'Lead QA'
        })
      })
    );
  }
}

module.exports = UserMock;

