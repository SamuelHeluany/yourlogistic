type UserAPIRole = "customer" | "sale";

type UserAPIResponse = {
  token: string;
  name: string;
  email: string;
  role: UserAPIRole;
};
