"use client";
import React from "react";
import TechStackCard from "../_components/tech-stack-card";
import { useGetAllTechStacks } from "@/hooks/useGetAllTechStacks";
import { Tag, TechStackItem } from "@/utils/types/globals";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function TechStackPage() {
  const { data: techStackData } = useGetAllTechStacks();

  // Initialize the tags object with the new 'auth' tag
  const tags: Record<Tag, TechStackItem[]> = {
    favourite: [],
    frontend: [],
    backend: [],
    other: [], // "other" represents "other tech & tools"
    auth: [], // New category for authentication-related tech stacks
  };

  if (techStackData?.length) {
    techStackData.forEach((ts) => {
      let addedToCategory = false;

      ts.techStackTags.forEach((tag) => {
        if (tags[tag as Tag]) {
          tags[tag as Tag].push(ts);
          addedToCategory = true;
        }
      });

      // Only add to 'other' if it's explicitly tagged as 'other tech & tools'
      if (!addedToCategory && ts.techStackTags.includes("other tech & tools")) {
        tags.other.push(ts);
      }
    });
  }

  return (
    <div className="p-6  rounded-lg shadow-md">
      <header className="mb-6">
        <h2 className="text-2xl font-bold">Tech Stack</h2>
        <h5 className="text-gray-600">
          Programming tech stack for building web apps that I use
        </h5>
      </header>

      <Tabs defaultValue="frontend" className="w-full">
        <TabsList className="grid grid-cols-5 w-full">
          <TabsTrigger value="favourite">Favourite</TabsTrigger>
          <TabsTrigger value="frontend">Frontend</TabsTrigger>
          <TabsTrigger value="backend">Backend</TabsTrigger>
          <TabsTrigger value="auth">Auth</TabsTrigger>
          <TabsTrigger value="other">Other Tech & Tools</TabsTrigger>
        </TabsList>

        {Object.entries(tags).map(([tag, tss]) => (
          <TabsContent key={tag} value={tag}>
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>
                  {tag === "other" ? "Other Tech & Tools" : tag}
                </CardTitle>
                <CardDescription>
                  {`Tech stacks categorized under ${
                    tag === "other" ? "Other Tech & Tools" : tag
                  }`}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {tss.length ? (
                  <div className="grid sm:grid-cols-3 gap-4">
                    {tss.map((ts) => (
                      <TechStackCard key={ts.id} {...ts} />
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    No items found in this tag
                  </p>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
