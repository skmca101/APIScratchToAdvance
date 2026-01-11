export class BaseApiService {
  constructor(request) {
    this.request = request;
  }

  get(url, params = {}) {
    return this.request.get(url, { params });
  }

  post(url, body) {
    return this.request.post(url, { data: body });
  }

  put(url, body) {
    return this.request.put(url, { data: body });
  }

  patch(url, body) {
    return this.request.patch(url, { data: body });
  }
}

