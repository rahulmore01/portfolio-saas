export default function DynamicCategory({
  params,
}: {
  // category is a slug
  params: { categoryid: string };
}) {
  return <div>My Post: {params.categoryid}</div>;
}
