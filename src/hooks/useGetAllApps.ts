import { allApps } from "@/utils/queries/public/get-all-apps";
import { useQuery } from "@tanstack/react-query";

export const useGetAllApps = () => {
  return useQuery({
    queryKey: ["get-apps"],
    queryFn: () => allApps(),
    refetchOnWindowFocus: false,
    staleTime: 10 * 60 * 1000,
  });
};
