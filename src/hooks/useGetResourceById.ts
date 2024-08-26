import { getResourceById } from "@/utils/queries/protected/get-resource-by-id";
import { useQuery } from "@tanstack/react-query";

export const useGetResourceById = (resourceId: string) => {
  return useQuery({
    queryKey: ["get-resource", resourceId],
    queryFn: () => getResourceById(resourceId),
    staleTime: 5 * 60 * 1000, // Cache data for 5 minutes
    refetchOnWindowFocus: false,
  });
};
