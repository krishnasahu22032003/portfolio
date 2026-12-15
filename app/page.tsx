
import About from "@/components/landing/AboutSection";
import Experience from "@/components/landing/ExperienceSection";
import Hero from "@/components/landing/Hero";
import Stack from "@/components/landing/StackSection";
import ProjectsGrid from "@/components/landing/ProjectSection";
import GithubActivity from "@/components/landing/Github";
import Blog from "@/components/landing/Blogs";
import LetsConnect from "@/components/landing/BookCall";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <About />
      <ProjectsGrid />
      <Experience />
        <Stack />
      <GithubActivity />
      <Blog />
      <LetsConnect />
    </div>
  );
}
