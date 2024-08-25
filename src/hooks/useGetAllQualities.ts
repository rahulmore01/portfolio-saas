import { allQualities } from "@/utils/queries/public/get-all-qualities";
import { useQuery } from "@tanstack/react-query";

export const useGetAllQulities = () => {
  return useQuery({
    queryKey: ["get-all-qualities"],
    queryFn: () => allQualities(),
    refetchOnWindowFocus: false,
    staleTime: 10 * 60 * 1000,
  });
};
