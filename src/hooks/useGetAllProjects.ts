import { allProjects } from "@/utils/queries/public/get-all-projects";
import { useQuery } from "@tanstack/react-query";

export const useGetAllProjects = () => {
  return useQuery({
    queryKey: ["get-all-projects"],
    queryFn: () => allProjects(),
    staleTime: 5 * 60 * 1000, // Cache data for 5 minutes
    refetchOnWindowFocus: false,
  });
};
