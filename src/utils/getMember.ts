import { members } from "@/src/data/member";

export const getMemberById = (id: string) => {
  return members.find((member) => member.id === id);
};
