import { AboutSection } from "@/components/organisms/AboutSection";
import { ContactSection } from "@/components/organisms/ContactSection";
import { ExperienceSection } from "@/components/organisms/ExperienceSection";
import { Sidebar } from "@/components/organisms/Sidebar";
import { SkillsSection } from "@/components/organisms/SkillsSection";
import { SplitLayout } from "@/components/templates/SplitLayout";

export default function HomePage() {
  return (
    <SplitLayout aside={<Sidebar />}>
      <AboutSection />
      <ExperienceSection />
      <SkillsSection />
      <ContactSection />
    </SplitLayout>
  );
}
