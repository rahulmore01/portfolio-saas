import { getProjectById } from "@/utils/queries/protected/get-proj-by-id";
import { useQuery } from "@tanstack/react-query";

export const useGetProjById = (projectId: string) => {
  return useQuery({
    queryKey: ["get-project", projectId],
    queryFn: () => getProjectById(projectId),
    staleTime: 5 * 60 * 1000, // Cache data for 5 minutes
    refetchOnWindowFocus: false,
  });
};
