import { adminProfile } from "@/utils/queries/public/admin-profile";
import { useQuery } from "@tanstack/react-query";

export const useGetAdminProfile = () => {
  return useQuery({
    queryKey: ["get-admin-profile"],
    queryFn: () => adminProfile(),
    refetchOnWindowFocus: false,
    staleTime: 10 * 60 * 1000,
  });
};
