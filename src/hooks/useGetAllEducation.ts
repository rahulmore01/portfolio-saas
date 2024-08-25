import { allEducation } from "@/utils/queries/public/get-all-educations";
import { useQuery } from "@tanstack/react-query";

export const useGetAllEducation = () => {
  return useQuery({
    queryKey: ["get-all-education"],
    queryFn: () => allEducation(),
    refetchOnWindowFocus: false,
    staleTime: 10 * 60 * 1000,
  });
};
