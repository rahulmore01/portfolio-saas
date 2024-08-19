import React from "react";
import UpdateAdminProfileForm from "./update-profile-form";

export default function UpdateProfile({
  params,
}: {
  params: {
    profileid: string;
  };
}) {
  return (
    <div>
      <UpdateAdminProfileForm profileId={params.profileid} />
    </div>
  );
}
