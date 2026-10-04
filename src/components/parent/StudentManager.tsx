"use client";

import { useState } from "react";
import { Flame, KeyRound, Loader2, Plus, Trash2, UserPlus, Zap } from "lucide-react";
import type {
  ArchiveStudentResponseBody,
  CreateStudentResponseBody,
  ResetStudentPasscodeResponseBody,
  StudentProfile,
} from "@/types/student";

const AVATAR_CHOICES = ["🧑‍🚀", "👧", "🦸", "🐯", "🦊", "🐼", "🧑‍🔬", "🐸"];
const GRADE_CHOICES = ["Year 5", "Year 6", "Year 7", "Year 8", "Year 9", "Year 10"];
const DEFAULT_PASSCODE = "1234";

function PasscodeReset({ studentId, pin }: { studentId: string; pin: string }) {
  const [open, setOpen] = useState(false);
  const [passcode, setPasscode] = useState("");
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<"idle" | "saved" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSave() {
    if (passcode.length !== 4) return;
    setSaving(true);
    setStatus("idle");
    setError(null);
    try {
      const res = await fetch("/api/parent/students", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin, studentId, passcode }),
      });
      const data: ResetStudentPasscodeResponseBody = await res.json();
      if (!res.ok || !data.success) {
        setStatus("error");
        setError(data.error ?? "Couldn't update the passcode.");
        return;
      }
      setStatus("saved");
      setPasscode("");
      setTimeout(() => setOpen(false), 1200);
    } catch {
      setStatus("error");
      setError("Couldn't reach the server.");
    } finally {
      setSaving(false);
    }
  }

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex shrink-0 items-center gap-1 rounded-full p-1.5 text-slate-300 hover:bg-sky-50 hover:text-sky-600"
        aria-label="Reset passcode"
      >
        <KeyRound className="h-4 w-4" />
      </button>
    );
  }

  return (
    <div className="mt-3 rounded-lg bg-sky-50 p-2.5 text-xs">
      <p className="font-medium text-sky-800">Set a new 4-digit passcode</p>
      <div className="mt-2 flex items-center gap-2">
        <input
          type="password"
          inputMode="numeric"
          maxLength={4}
          value={passcode}
          onChange={(e) => setPasscode(e.target.value.replace(/\D/g, "").slice(0, 4))}
          placeholder="1234"
          className="w-20 rounded-lg border border-sky-200 bg-white px-2 py-1 text-center tracking-[0.3em] outline-none focus:border-sky-400"
        />
        <button
          type="button"
          onClick={handleSave}
          disabled={saving || passcode.length !== 4}
          className="rounded-lg bg-sky-600 px-2.5 py-1 font-semibold text-white hover:bg-sky-700 disabled:opacity-50"
        >
          {saving ? "Saving..." : "Save"}
        </button>
        <button
          type="button"
          onClick={() => setOpen(false)}
          disabled={saving}
          className="rounded-lg border border-sky-200 px-2.5 py-1 font-semibold text-sky-700 hover:bg-sky-100"
        >
          Cancel
        </button>
      </div>
      {status === "saved" && <p className="mt-1.5 font-medium text-emerald-700">Passcode updated.</p>}
      {status === "error" && <p className="mt-1.5 font-medium text-rose-700">{error}</p>}
    </div>
  );
}

function StudentCard({
  student,
  pin,
  canRemove,
  onArchived,
}: {
  student: StudentProfile;
  pin: string;
  canRemove: boolean;
  onArchived: (studentId: string) => void;
}) {
  const [confirming, setConfirming] = useState(false);
  const [removing, setRemoving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleRemove() {
    setRemoving(true);
    setError(null);
    try {
      const res = await fetch("/api/parent/students", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin, studentId: student.id }),
      });
      const data: ArchiveStudentResponseBody = await res.json();
      if (!res.ok || !data.success) {
        setError(data.error ?? "Couldn't remove this student.");
        setRemoving(false);
        return;
      }
      onArchived(student.id);
    } catch {
      setError("Couldn't reach the server.");
      setRemoving(false);
    }
  }

  return (
    <div className="rounded-xl border border-slate-100 p-3">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-50 text-xl">
          {student.avatar}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate font-semibold text-slate-800">{student.name}</p>
          <p className="text-xs text-slate-400">{student.gradeLevel}</p>
          <div className="mt-1 flex items-center gap-2 text-xs font-medium text-slate-500">
            <span className="flex items-center gap-1">
              <Flame className="h-3 w-3 text-orange-400" /> {student.streak}
            </span>
            <span className="flex items-center gap-1">
              <Zap className="h-3 w-3 text-amber-400" /> {student.xp.toLocaleString("en-NZ")}
            </span>
          </div>
        </div>
        <PasscodeReset studentId={student.id} pin={pin} />
        {canRemove && !confirming && (
          <button
            type="button"
            onClick={() => setConfirming(true)}
            aria-label={`Remove ${student.name}`}
            className="shrink-0 rounded-full p-1.5 text-slate-300 hover:bg-rose-50 hover:text-rose-500"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        )}
      </div>

      {confirming && (
        <div className="mt-3 rounded-lg bg-rose-50 p-2.5 text-xs">
          <p className="font-medium text-rose-800">
            Remove {student.name}? They&apos;ll disappear from the student list — their history is kept, not deleted.
          </p>
          <div className="mt-2 flex gap-2">
            <button
              type="button"
              onClick={handleRemove}
              disabled={removing}
              className="rounded-lg bg-rose-600 px-2.5 py-1 font-semibold text-white hover:bg-rose-700 disabled:opacity-50"
            >
              {removing ? "Removing..." : "Confirm Remove"}
            </button>
            <button
              type="button"
              onClick={() => setConfirming(false)}
              disabled={removing}
              className="rounded-lg border border-rose-200 px-2.5 py-1 font-semibold text-rose-700 hover:bg-rose-100"
            >
              Cancel
            </button>
          </div>
          {error && <p className="mt-1.5 font-medium text-rose-700">{error}</p>}
        </div>
      )}
    </div>
  );
}

export default function StudentManager({
  pin,
  students,
  supabaseConfigured,
  onStudentCreated,
  onStudentArchived,
}: {
  pin: string;
  students: StudentProfile[];
  supabaseConfigured: boolean;
  onStudentCreated: (student: StudentProfile) => void;
  onStudentArchived: (studentId: string) => void;
}) {
  const [name, setName] = useState("");
  const [gradeLevel, setGradeLevel] = useState(GRADE_CHOICES[2]);
  const [avatar, setAvatar] = useState(AVATAR_CHOICES[0]);
  const [passcode, setPasscode] = useState(DEFAULT_PASSCODE);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || passcode.length !== 4) return;
    setCreating(true);
    setError(null);
    try {
      const res = await fetch("/api/parent/students", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin, name: name.trim(), gradeLevel, avatar, passcode }),
      });
      const data: CreateStudentResponseBody = await res.json();
      if (!res.ok || !data.success || !data.student) {
        setError(data.error ?? "Couldn't create the student profile.");
        return;
      }
      onStudentCreated(data.student);
      setName("");
      setPasscode(DEFAULT_PASSCODE);
    } catch {
      setError("Couldn't reach the server.");
    } finally {
      setCreating(false);
    }
  }

  return (
    <div className="space-y-6">
      {!supabaseConfigured && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
          Supabase isn&apos;t connected, so only the single built-in default student is available — adding more
          students needs a cloud directory. Connect Supabase to enable multi-student profiles.
        </div>
      )}

      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <p className="mb-4 font-semibold text-slate-800">All Students</p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {students.map((student) => (
            <StudentCard
              key={student.id}
              student={student}
              pin={pin}
              canRemove={supabaseConfigured && students.length > 1}
              onArchived={onStudentArchived}
            />
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <p className="mb-4 flex items-center gap-2 font-semibold text-slate-800">
          <UserPlus className="h-4 w-4 text-sky-600" /> Add a Student
        </p>
        <form onSubmit={handleCreate} className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-500">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Mia"
              disabled={!supabaseConfigured}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400 disabled:opacity-50"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-500">Grade Level</label>
            <select
              value={gradeLevel}
              onChange={(e) => setGradeLevel(e.target.value)}
              disabled={!supabaseConfigured}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm disabled:opacity-50"
            >
              {GRADE_CHOICES.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-500">Avatar</label>
            <div className="flex flex-wrap gap-2">
              {AVATAR_CHOICES.map((a) => (
                <button
                  key={a}
                  type="button"
                  onClick={() => setAvatar(a)}
                  disabled={!supabaseConfigured}
                  className={`flex h-10 w-10 items-center justify-center rounded-full border-2 text-xl disabled:opacity-50 ${
                    avatar === a ? "border-sky-500" : "border-transparent hover:border-slate-200"
                  }`}
                >
                  {a}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-500">4-Digit Passcode</label>
            <input
              type="text"
              inputMode="numeric"
              maxLength={4}
              value={passcode}
              onChange={(e) => setPasscode(e.target.value.replace(/\D/g, "").slice(0, 4))}
              placeholder={DEFAULT_PASSCODE}
              disabled={!supabaseConfigured}
              className="w-24 rounded-lg border border-slate-200 px-3 py-2 text-center text-sm tracking-[0.3em] outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400 disabled:opacity-50"
            />
            <p className="mt-1 text-[11px] text-slate-400">Used to log in on the Student Access portal. Defaults to {DEFAULT_PASSCODE}.</p>
          </div>

          {error && <p className="text-xs font-medium text-rose-600">{error}</p>}

          <button
            type="submit"
            disabled={creating || !name.trim() || passcode.length !== 4 || !supabaseConfigured}
            className="flex items-center gap-2 rounded-xl bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700 disabled:opacity-50"
          >
            {creating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
            Add Student
          </button>
        </form>
      </section>
    </div>
  );
}
