import { allDeskItems } from "@/utils/queries/public/get-all-desk-items";
import { useQuery } from "@tanstack/react-query";

export const useGetAllDeskItems = () => {
  return useQuery({
    queryKey: ["get-desk-items"],
    queryFn: () => allDeskItems(),
    refetchOnWindowFocus: false,
    staleTime: 10 * 60 * 1000,
  });
};
