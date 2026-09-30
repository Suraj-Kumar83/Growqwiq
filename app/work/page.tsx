import SelectedWork from "@/components/sections/SelectedWork";
import WorkDone from "@/components/work/WorkDone";
import WorkHero from "@/components/work/WorkHero";
import WorkSocialMedia from "@/components/work/WorkSocialMedia";

export default function WorkPage() {
  return (
    <>
      <WorkHero />
      <WorkDone/>
      <WorkSocialMedia/>
    </>
  );
}