import { useSession } from "../auth-client";

export const GetSessionFromClient = () => {
  const { data: session } = useSession();
  return session;
};
