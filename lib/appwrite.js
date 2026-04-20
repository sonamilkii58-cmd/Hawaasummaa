import { Client, Account, Databases, ID, Query } from "appwrite";

const client = new Client();

client
  .setEndpoint("https://fra.cloud.appwrite.io/v1")
  .setProject("69d9f358003adacbf77a");

export const account = new Account(client);
export const databases = new Databases(client);
export { ID, Query };

export const DATABASE_ID = "69da02a90021bb639212";

export const COLLECTIONS = {
  USERS: "users",
  POSTS: "posts",
  COMMENTS: "comments",
};
