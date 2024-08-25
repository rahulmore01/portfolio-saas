import { allCarriers } from "@/utils/queries/public/get-all-carriers";
import { useQuery } from "@tanstack/react-query";

export const useGetAllCarriers = () => {
  return useQuery({
    queryKey: ["get-all-carriers"],
    queryFn: () => allCarriers(),
    refetchOnWindowFocus: false,
    staleTime: 10 * 60 * 1000,
  });
};
