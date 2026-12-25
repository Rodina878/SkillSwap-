export interface IRegister {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

export interface IAuthResponse {
  message: string;
  data: { token: string; user: { _id: string; email: string; role: string } };
}