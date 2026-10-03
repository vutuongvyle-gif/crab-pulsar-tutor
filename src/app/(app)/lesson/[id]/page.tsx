import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getLessonById, LESSONS } from "@/data/curriculum";
import LessonSession from "@/components/LessonSession";

export function generateStaticParams() {
  return LESSONS.map((lesson) => ({ id: lesson.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const lesson = getLessonById(id);
  return { title: lesson ? `${lesson.title} · Crab Pulsar Tutor` : "Lesson · Crab Pulsar Tutor" };
}

export default async function LessonPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const lesson = getLessonById(id);

  if (!lesson) {
    notFound();
  }

  return <LessonSession lesson={lesson} />;
}
