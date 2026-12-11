"use client";

import HomeNav from "@/components/story/HomeNav";
import StoryHero from "@/components/story/StoryHero";
import MethodStrip from "@/components/story/MethodStrip";
import WorkChapter from "@/components/story/WorkChapter";
import ProjectsTablet from "@/components/story/ProjectsTablet";
import GraphChapter from "@/components/story/GraphChapter";
import RecordDeal from "@/components/story/RecordDeal";
import GalleryFan from "@/components/story/GalleryFan";
import OffTheClock from "@/components/story/OffTheClock";
import Toolkit from "@/components/Toolkit";
import Explore from "@/components/story/Explore";
import Colophon from "@/components/Colophon";

export default function Story() {
  return (
    <>
      <HomeNav />
      <main id="main">
        <StoryHero />
        <OffTheClock />
        <WorkChapter />
        <Toolkit />
        <ProjectsTablet />
        <MethodStrip />
        <RecordDeal />
        <GalleryFan />
        <GraphChapter />
        <Explore />
      </main>
      <Colophon />
    </>
  );
}
