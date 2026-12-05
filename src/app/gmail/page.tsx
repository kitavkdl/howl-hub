import PageHeader from "@/components/PageHeader";
import { getCourses, getEmailSummaries } from "@/lib/data";
import EmailSummaryList from "./EmailSummaryList";

export default async function GmailPage() {
  const [emails, courses] = await Promise.all([
    getEmailSummaries(),
    getCourses(),
  ]);

  return (
    <>
      <PageHeader
        title="Gmail Summary"
        description="A quick look at your recent email, with important messages first."
      />
      <EmailSummaryList courses={courses} emails={emails} />
    </>
  );
}
