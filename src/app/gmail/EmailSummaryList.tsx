"use client";

import { useState } from "react";
import Card from "@/components/Card";
import { formatDateTime } from "@/lib/format";
import type { Course, EmailSummary } from "@/lib/types";

type EmailSummaryListProps = {
  courses: Course[];
  emails: EmailSummary[];
};

export default function EmailSummaryList({
  courses,
  emails,
}: EmailSummaryListProps) {
  const [importantOnly, setImportantOnly] = useState(false);
  const [selectedCourseId, setSelectedCourseId] = useState("all");

  const courseNames = new Map(courses.map((course) => [course.id, course.code]));
  const filteredEmails = emails
    .filter((email) => !importantOnly || email.important)
    .filter(
      (email) =>
        selectedCourseId === "all" || email.courseId === selectedCourseId,
    )
    .sort(
      (a, b) =>
        Number(b.important) - Number(a.important) ||
        Date.parse(b.receivedAt) - Date.parse(a.receivedAt),
    );

  return (
    <>
      <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <label className="flex items-center gap-2 text-sm">
          <input
            checked={importantOnly}
            className="size-4 accent-blue-700 dark:accent-blue-400"
            onChange={(event) => setImportantOnly(event.target.checked)}
            type="checkbox"
          />
          Important only
        </label>

        <label className="flex flex-col gap-1 text-sm sm:flex-row sm:items-center sm:gap-2">
          Course
          <select
            className="rounded-lg border border-black/15 bg-white px-3 py-2 text-black dark:border-white/20 dark:bg-black dark:text-white"
            onChange={(event) => setSelectedCourseId(event.target.value)}
            value={selectedCourseId}
          >
            <option value="all">All courses</option>
            {courses.map((course) => (
              <option key={course.id} value={course.id}>
                {course.code}
              </option>
            ))}
          </select>
        </label>
      </div>

      {filteredEmails.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filteredEmails.map((email) => (
            <Card key={email.id} title={email.subject}>
              <div className="space-y-3">
                <p className="font-medium text-black dark:text-white">
                  From {email.from}
                </p>
                <p>{formatDateTime(email.receivedAt)}</p>
                {email.courseId && (
                  <p>{courseNames.get(email.courseId) ?? "Course email"}</p>
                )}
                <p>{email.summary}</p>
                {email.important && (
                  <span className="inline-block rounded-full bg-amber-100 px-2 py-1 text-xs font-medium text-amber-900 dark:bg-amber-300/15 dark:text-amber-200">
                    Important
                  </span>
                )}
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <p className="rounded-xl border border-dashed border-black/20 p-6 text-center text-black/60 dark:border-white/20 dark:text-white/60">
          {emails.length === 0
            ? "There are no email summaries right now."
            : "No email summaries match these filters."}
        </p>
      )}
    </>
  );
}
