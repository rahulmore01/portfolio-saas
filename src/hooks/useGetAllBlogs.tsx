import { useQuery } from "@tanstack/react-query";
import { allBlogs } from "@/utils/queries/get-all-blogs";

export const useGetAllBlogs = () => {
  return useQuery({
    queryKey: ["get-all-blogs"],
    queryFn: () => allBlogs(),
  });
};
