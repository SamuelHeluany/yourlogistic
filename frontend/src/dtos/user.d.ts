type UserAPIRole = "customer" | "sale";

type UserAPIResponse = {
  token: string;
  user: {
    id: string;
    name: string;
    email: string;
    role: UserAPIRole;
    createdAt: string;
    updatedAt: string;
  };
};
