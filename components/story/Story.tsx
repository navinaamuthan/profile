"use client";

import HomeNav from "@/components/story/HomeNav";
import StoryHero from "@/components/story/StoryHero";
import WorkChapter from "@/components/story/WorkChapter";
import ProjectsTablet from "@/components/story/ProjectsTablet";
import GraphChapter from "@/components/story/GraphChapter";
import RecordDeal from "@/components/story/RecordDeal";
import GalleryFan from "@/components/story/GalleryFan";
import Explore from "@/components/story/Explore";
import Colophon from "@/components/Colophon";

export default function Story() {
  return (
    <>
      <HomeNav />
      <main>
        <StoryHero />
        <WorkChapter />
        <ProjectsTablet />
        <GraphChapter />
        <RecordDeal />
        <GalleryFan />
        <Explore />
      </main>
      <Colophon />
    </>
  );
}
