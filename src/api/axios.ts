// const apiUrl = import.meta.env.VITE_API_URL;
const apiUrl = "https://dummyjson.com";


import type { ErrorObject } from "../shared/entities/error";

// let getToken: () => string | undefined = () => undefined;

// export const setupApiClient = (getTokenFn: () => string | undefined) => {
//   getToken = getTokenFn;
// };

export type Params = Record<string, string | number | string[] | boolean>;

const buildQuery = (params?: Params) => {
  if (!params) return "";

  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (Array.isArray(value)) {
      value.forEach((v) => searchParams.append(key, String(v)));
    } else {
      searchParams.set(key, String(value));
    }
  });

  return "?" + searchParams.toString();
};

const defaultHeader = () => {
  const token = localStorage.getItem('token');
  let defaultObject = {
    "Content-Type": "application/json",
  };

  if (token) {
    defaultObject = Object.assign({ Authorization: `Bearer ${token}` }, defaultObject);
  }

  return defaultObject;
};

const handleResponse = async (res: Response) => {
  const contentType = res.headers.get("content-type");
  const data = contentType?.includes("application/json")
    ? await res.json()
    : await res.text();

  if (!res.ok) {
    switch (res.status) {
      case 401:
        throw {
          status: res.status,
          message: data?.message || res.statusText,
          data: data.data,
        } as ErrorObject;
      case 404:
        throw {
          status: res.status,
          message: data?.message || res.statusText,
          data: data.data,
        } as ErrorObject;
      case 400:
        throw {
          status: res.status,
          message: data?.message || res.statusText,
          data: data.data,
        } as ErrorObject;
      default:
        throw {
          status: res.status,
          message: data?.message || res.statusText,
          data: data.data,
        } as ErrorObject;
    }
  }

  return data;
};

export const api = {
  get: (url: string, params?: Params, headers?: HeadersInit) =>
    fetch(`${apiUrl}${url}${buildQuery(params)}`, {
      method: "GET",
      headers: {
        ...defaultHeader(),
        ...headers,
      },
      // credentials: "include",
    }).then(handleResponse),

  post: (url: string, body?: object, headers?: HeadersInit) =>
    fetch(`${apiUrl}${url}`, {
      method: "POST",
      headers: {
        ...defaultHeader(),
        ...headers,
      },
      body: JSON.stringify(body),
      // credentials: "include",
    }).then(handleResponse),

  put: (url: string, body?: object, headers?: HeadersInit) =>
    fetch(apiUrl + url, {
      method: "PUT",
      headers: {
        ...defaultHeader(),
        ...headers,
      },
      credentials: "include",
      body: JSON.stringify(body),
    }).then(handleResponse),

  patch: (url: string, body?: object, headers?: HeadersInit) =>
    fetch(apiUrl + url, {
      method: "PATCH",
      headers: {
        ...defaultHeader(),
        ...headers,
      },
      // credentials: "include",
      body: JSON.stringify(body),
    }).then(handleResponse),

  delete: (url: string, headers?: HeadersInit) =>
    fetch(apiUrl + url, {
      method: "DELETE",
      headers: {
        ...defaultHeader(),
        ...headers,
      },
      // credentials: "include",
    }).then(handleResponse),
};