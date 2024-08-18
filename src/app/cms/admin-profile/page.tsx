"use client";

import { useGetAdminProfile } from "@/hooks/useGetAdminProfile";
import React from "react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function AdminProfile() {
  const { data: adminProfileData, isLoading } = useGetAdminProfile();
  const router = useRouter();

  if (isLoading) {
    return <p>Loading...</p>;
  }

  // If admin profile exists, display the profile details
  if (adminProfileData) {
    return (
      <div className="p-6 max-w-sm mx-auto bg-white rounded-xl shadow-md space-y-4">
        <div className="flex items-center space-x-4">
          <img
            className="h-12 w-12 rounded-full"
            src={adminProfileData.adminImg}
            alt={`${adminProfileData.adminName}'s avatar`}
          />
          <div>
            <div className="text-xl font-medium text-black">
              {adminProfileData.adminName}
            </div>
            <p className="text-gray-500">{adminProfileData.adminOccupation}</p>
          </div>
        </div>
        <p className="text-gray-700">{adminProfileData.adminBio}</p>
        <p className="text-gray-500">
          Location: {adminProfileData.adminLocation}
        </p>
        <p className="text-gray-500">
          Status: {adminProfileData.adminStatus ? "Active" : "Inactive"}
        </p>
        <div>
          <h3 className="text-lg font-semibold">Social Profiles:</h3>
          <ul className="list-disc list-inside">
            {adminProfileData.adminSocials.map((social, index) => (
              <li key={index}>
                <a
                  href={social.socialHandleLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-500 hover:underline"
                >
                  {social.socialHandleName}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <a
          href={adminProfileData.adminResume}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-500 hover:underline"
        >
          View Resume
        </a>
      </div>
    );
  }

  // If no admin profile exists, show a button to create one
  return (
    <div className="p-6 max-w-sm mx-auto bg-white rounded-xl shadow-md space-y-4">
      <p>No admin profile found. You can create one:</p>
      <Button onClick={() => router.push("/cms/admin-profile/create")}>
        Create Admin Profile
      </Button>
    </div>
  );
}
