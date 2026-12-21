import { Hero } from "@/components/sections/Hero";
import { EngineeringNarrative } from "@/components/sections/EngineeringNarrative";
import { SelectedSystems } from "@/components/sections/SelectedSystems";
import { Impact } from "@/components/sections/Impact";
import { HumanSide } from "@/components/sections/HumanSide";
import { Connect } from "@/components/sections/Connect";

export default function HomePage() {
  return (
    <>
      <Hero />
      <EngineeringNarrative />
      <SelectedSystems />
      <Impact />
      <HumanSide />
      <Connect />
    </>
  );
}
