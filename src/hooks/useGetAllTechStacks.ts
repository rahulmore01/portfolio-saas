import { allTechStacks } from "@/utils/queries/public/get-all-tech-stacks";
import { useQuery } from "@tanstack/react-query";

export const useGetAllTechStacks = () => {
  return useQuery({
    queryKey: ["get-all-techstacks"],
    queryFn: () => allTechStacks(),
    staleTime: 5 * 60 * 1000, // Cache data for 5 minutes
    refetchOnWindowFocus: false,
  });
};
