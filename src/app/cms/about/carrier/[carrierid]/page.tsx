import React from "react";
import UpdateCarrierForm from "./update-carrier-form";

export default function UpdateCarrier({
  params,
}: {
  params: { carrierid: string };
}) {
  return (
    <div className="p-4">
      <UpdateCarrierForm carrierId={params.carrierid} />
    </div>
  );
}
