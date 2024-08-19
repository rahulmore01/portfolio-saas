import { allResources } from "@/utils/queries/public/get-all-resources";
import { useQuery } from "@tanstack/react-query";

export const useGetAllResources = () => {
  return useQuery({
    queryKey: ["get-resources"],
    queryFn: () => allResources(),
  });
};
