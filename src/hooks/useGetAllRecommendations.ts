import { allRecommendation } from "@/utils/queries/public/get-all-recom";
import { useQuery } from "@tanstack/react-query";

export const useGetAllRecommendations = () => {
  return useQuery({
    queryKey: ["get-recommendation"],
    queryFn: () => allRecommendation(),
  });
};
