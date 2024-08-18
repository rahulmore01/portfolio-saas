import React from "react";
import UpdateEducationForm from "./update-edu-form";

export default function UpdateEducation({
  params,
}: {
  params: { eduid: string };
}) {
  return (
    <div>
      <UpdateEducationForm eduId={params.eduid} />
    </div>
  );
}
