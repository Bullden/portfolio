import { AboutSection } from "@/components/organisms/AboutSection";
import { ContactSection } from "@/components/organisms/ContactSection";
import { ExperienceSection } from "@/components/organisms/ExperienceSection";
import { Sidebar } from "@/components/organisms/Sidebar";
import { SkillsSection } from "@/components/organisms/SkillsSection";
import { PageLayout } from "@/components/templates/PageLayout";

export default function HomePage() {
  return (
    <PageLayout aside={<Sidebar />}>
      <AboutSection />
      <ExperienceSection />
      <SkillsSection />
      <ContactSection />
    </PageLayout>
  );
}
