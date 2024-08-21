"use client";

import { useGetAdminProfile } from "@/hooks/useGetAdminProfile";
import React from "react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function AdminProfile() {
  const { data: adminData, isLoading } = useGetAdminProfile();
  const router = useRouter();

  if (isLoading) {
    return <p>Loading...</p>;
  }

  // If admin profile exists, display the profile details
  if (adminData) {
    return (
      <div className="mx-auto max-w-sm space-y-4 rounded-xl bg-white p-6 shadow-md">
        <div className="flex items-center space-x-4">
          <img
            className="h-12 w-12 rounded-full"
            src={adminData.adminImg}
            alt={`${adminData.adminName}'s avatar`}
          />
          <div>
            <div className="text-xl font-medium text-black">
              {adminData.adminName}
            </div>
            <p className="text-gray-500">{adminData.adminOccupation}</p>
          </div>
        </div>
        <p className="text-gray-700">{adminData.adminBio}</p>
        <p className="text-gray-500">Location: {adminData.adminLocation}</p>
        <p className="text-gray-500">
          Status: {adminData.adminStatus ? "Active" : "Inactive"}
        </p>
        <div>
          <h3 className="text-lg font-semibold">Social Profiles:</h3>
          <ul className="list-inside list-disc">
            {adminData.adminSocials.map((social, index) => (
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
          href={adminData.adminResume}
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
    <div className="mx-auto max-w-sm space-y-4 rounded-xl bg-white p-6 shadow-md">
      <p>No admin profile found. You can create one:</p>
      <Button onClick={() => router.push("/cms/admin-profile/create")}>
        Create Admin Profile
      </Button>
    </div>
  );
}
