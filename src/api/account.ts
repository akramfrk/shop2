import { client } from "./client";
export type Profile = {
  id: string;
  name: string;
  email: string;
  image?: string;
};
export const getProfile = async () =>
  (await client.get<Profile>("/account")).data;
