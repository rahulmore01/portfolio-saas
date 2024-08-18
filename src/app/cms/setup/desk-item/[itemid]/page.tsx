import React from "react";
import UpdateDeskItemsForm from "./update-desk-item-form";

export default function UpdateDeskItem({
  params,
}: {
  params: { itemid: string };
}) {
  return (
    <div>
      <UpdateDeskItemsForm deskItemId={params.itemid} />
    </div>
  );
}
