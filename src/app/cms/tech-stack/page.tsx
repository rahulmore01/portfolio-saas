"use client";
import React from "react";
import Link from "next/link";
import TechStackCard from "../_components/tech-stack-card";
import { useGetAllTechStacks } from "@/hooks/useGetAllTechStacks";

export default function TechStackPage() {
  const { data: techStackData } = useGetAllTechStacks();

  return (
    <div className="w-full">
      <div className="w-full flex justify-end mt-20">
        <Link href="/cms/tech-stack/create">Create</Link>
      </div>
      <div className="flex flex-col items-center justify-center rounded-lg border border-dashed shadow-sm">
        <div>
          <button className="text-red-500 bg-yellow-500">create blogs</button>
        </div>
        <div className="flex flex-col items-center text-center">
          {!techStackData?.length ? (
            <>
              <h3 className="text-2xl font-bold tracking-tight">
                You have no documents
              </h3>
              <p className="text-sm text-muted-foreground mb-3">
                Documents will show here once you&apos;ve created documents
              </p>
            </>
          ) : (
            <div className="grid sm:grid-cols-3 gap-4 mx-auto">
              {techStackData.map((ts) => (
                <TechStackCard
                  key={ts.id}
                  id={ts.id}
                  techStackName={ts.techStackName}
                  techStackImg={ts.techStackImg}
                  techStackTags={ts.techStackTags}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
