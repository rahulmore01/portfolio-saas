"use client";

import React from "react";
import { GlobeWrapper } from "../_components/globe-wrapper";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface ProfessionalCareer {
  name: string;
  position: string;
  duration: string;
  location: string;
}

interface Education {
  universityLogo: string;
  qualification: string;
  collegeName: string;
  years: string;
  gpa: string;
  achievement: string;
}

interface Quality {
  type: "speaker" | "leader";
  details: string;
}

interface AboutData {
  aboutDescription?: string;
  resumeLink?: string;
  professionalCareer?: ProfessionalCareer[];
  education?: Education[];
  qualities?: Quality[];
}

const aboutData: AboutData[] = [
  {
    aboutDescription:
      "I am a passionate software developer with a strong background in building scalable web applications. My expertise includes front-end development, back-end services, and API integrations. I am committed to continuous learning and applying best practices to create impactful software solutions.",
  },
  {
    resumeLink: "https://www.example.com/resume.pdf",
  },
  {
    professionalCareer: [
      {
        name: "Zap Pvt Ltd",
        position: "Software Engineer",
        duration: "Jan 2021 - Present",
        location: "baner,pune",
      },
      {
        name: "Tech Innovations",
        position: "Junior Developer",
        duration: "Jun 2019 - Dec 2020",
        location: "baner,pune",
      },
    ],
  },
  {
    education: [
      {
        universityLogo: "https://www.example.com/university-logo.png",
        qualification: "Bachelor of Science in Computer Science",
        collegeName: "ABC University",
        years: "2015-2019",
        gpa: "3.8",
        achievement: "Graduated with Honors",
      },
      {
        universityLogo: "https://www.example.com/college-logo.png",
        qualification: "Master of Science in Software Engineering",
        collegeName: "XYZ Institute",
        years: "2019-2021",
        gpa: "3.9",
        achievement: "Top of the Class",
      },
    ],
  },
  {
    qualities: [
      {
        type: "speaker",
        details:
          "Presented a research paper on 'Advanced Algorithms for Data Sorting' at the International Conference on Computer Science, 2022.",
      },
      {
        type: "leader",
        details:
          "Led a team of developers to deliver a major software project ahead of schedule.",
      },
    ],
  },
];

export default function About() {
  const about = aboutData.reduce((acc, cur) => ({ ...acc, ...cur }), {});

  return (
    <div className="max-w-4xl mx-auto space-y-8 p-8">
      {/* About Description */}
      {about.aboutDescription && (
        <section>
          <h2 className="text-3xl font-bold text-center mb-4">
            Here is My Story
          </h2>
          <h6 className="text-xl text-center mb-6">
            Journey Lorem ipsum dolor sit amet, consectetur adipisicing elit.
            At, fugit?
          </h6>
          <p className="text-lg">{about.aboutDescription}</p>
        </section>
      )}

      {/* Globe Wrapper - Uncomment if needed */}
      {/* <GlobeWrapper /> */}

      {/* Resume Button */}
      {about.resumeLink && (
        <section className="text-center mb-6">
          <Link
            href={about.resumeLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="mr-2">📄</span> Download Resume
          </Link>
        </section>
      )}

      {/* Professional Career */}

      {about.professionalCareer && (
        <div>
          <h3 className="text-2xl font-semibold">Professional Career</h3>
          <ul className="list-disc ml-6">
            {about.professionalCareer.map((job, index) => (
              <li key={index} className="flex flex-col rounded-lg border ">
                <div className="flex">
                  <h5>{job.name}</h5>
                  <p>{job.duration}</p>
                </div>
                <h3>{job.position}</h3>
                <p>{job.location}</p>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Education */}
      {about.education && (
        <section>
          <h3 className="text-2xl font-semibold mb-4">Education</h3>
          <ul className="space-y-4">
            {about.education.map((edu, index) => (
              <li
                key={index}
                className="flex items-center p-4 border rounded-lg shadow-md"
              >
                <img
                  src={edu.universityLogo}
                  alt={`${edu.collegeName} Logo`}
                  className="h-16 w-16 object-cover mr-4"
                />
                <div>
                  <h4 className="text-lg font-semibold">{edu.qualification}</h4>
                  <p className="text-gray-700">{edu.collegeName}</p>
                  <p className="text-gray-500">{edu.years}</p>
                  <p className="text-gray-700">GPA: {edu.gpa}</p>
                  <p className="text-gray-600">{edu.achievement}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Qualities */}
      {about.qualities && (
        <section>
          <h3 className="text-2xl font-semibold mb-4">Qualities</h3>
          <ul className="space-y-4">
            {about.qualities.map((quality, index) => (
              <li key={index} className="p-4 border rounded-lg shadow-md">
                <h4 className="text-lg font-semibold">{quality.type}</h4>
                <p className="text-gray-700">{quality.details}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
