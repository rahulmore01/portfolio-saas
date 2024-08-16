import { allTechStacks } from "@/utils/queries/get-all-tech-stacks";
import { useQuery } from "@tanstack/react-query";

export const useGetAllTechStacks = () => {
  return useQuery({
    queryKey: ["get-all-techstacks"],
    queryFn: () => allTechStacks(),
  });
};
