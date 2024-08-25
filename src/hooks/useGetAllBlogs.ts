import { useQuery } from "@tanstack/react-query";
import { allBlogs } from "@/utils/queries/public/get-all-blogs";

export const useGetAllBlogs = () => {
  return useQuery({
    queryKey: ["get-all-blogs"],
    queryFn: () => allBlogs(),
    refetchOnWindowFocus: false,
    staleTime: 10 * 60 * 1000,
  });
};
