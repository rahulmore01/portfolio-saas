// "use client";
// import React from "react";
// import BlogCard from "../_components/projects-card";
// import Link from "next/link";
// import { checkRole } from "@/utils/auth/roles";
// // import { useGetAllProjects } from "@/hooks/useGetAllProjects";

// export default function BlogsPage() {
// //   const { data: projectsData } = useGetAllProjects();

//   return (
//     <div className="w-full">
//       <div className="w-full flex justify-end mt-20">
//         <Link href="/cms/blogs/create">Create</Link>
//       </div>
//       <div className="flex flex-col items-center justify-center rounded-lg border border-dashed shadow-sm">
//         <div>
//           {checkRole("admin") && (
//             <button className="text-red-500 bg-yellow-500">create blogs</button>
//           )}
//         </div>
//         <div className="flex flex-col items-center text-center">
//           {!projectsData?.length ? (
//             <>
//               <h3 className="text-2xl font-bold tracking-tight">
//                 You have no documents
//               </h3>
//               <p className="text-sm text-muted-foreground mb-3">
//                 Documents will show here once you&apos;ve created documents
//               </p>
//             </>
//           ) : (
//             <div className="grid sm:grid-cols-3 gap-4 mx-auto">
//               {projectsData.map((projects) => (
//                 <BlogCard
//                   key={projects.id} // Pass the id for unique identification
//                   id={projects.id} // Ensure all required props are passed
//                   title={projects.title}
//                   description={projects.description}
//                   tags={projects.tags}
//                   views={projects?.views || "No views available"} // Provide a default value for views
//                   articleLink={projects.articleLink}
//                   publishingDate={projects.publishingDate}
//                   isPublished={projects.isPublished}
//                 />
//               ))}
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }
import React from "react";

export default function BlogPage() {
  return <div>page</div>;
}
