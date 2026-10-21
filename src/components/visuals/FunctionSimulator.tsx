"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import { useLocale } from "@/lib/i18n";

type Action = "print" | "return";

const KW = "font-bold text-amber-400";
const FN = "text-sky-300";
const PARAM = "text-pink-300";
const STR = "text-emerald-300";
const CMT = "italic text-slate-400";

/** Interactive "Python Function Simulator" — see FunctionSimulatorVisual. Python code never translates. */
export default function FunctionSimulator() {
  const locale = useLocale();
  const vi = locale === "vi";
  const [rawName, setRawName] = useState("Rawiri");
  const [action, setAction] = useState<Action>("print");
  const [ran, setRan] = useState(false);

  const name = rawName || "Someone";

  function change<T>(setter: (v: T) => void, value: T) {
    setter(value);
    setRan(false);
  }

  return (
    <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4">
      <div>
        <p className="text-center text-sm font-semibold text-slate-800">🐍 Python Function Simulator</p>
        <p className="mt-1 text-center text-xs text-slate-500">
          {vi
            ? "Tùy chỉnh hàm, truyền một đối số và xem print() khác return như thế nào!"
            : "Customise the function, pass an argument, and see how print() differs from return!"}
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-sm font-semibold text-slate-700">
            1. {vi ? "Thiết lập hàm" : "Set up your function"}
          </p>
          <label className="block text-xs font-medium text-slate-600">
            {vi ? "Tên học sinh (đối số):" : "Student name (argument):"}
            <input
              type="text"
              value={rawName}
              onChange={(e) => change(setRawName, e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
            />
          </label>
          <label className="block text-xs font-medium text-slate-600">
            {vi ? "Bên trong thân hàm, ta sẽ:" : "Inside the function body, should we:"}
            <select
              value={action}
              onChange={(e) => change(setAction, e.target.value as Action)}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              <option value="print">{vi ? "PRINT — in lời chào ra màn hình" : "PRINT the greeting directly"}</option>
              <option value="return">{vi ? "RETURN — trả về chuỗi lời chào" : "RETURN the greeting string"}</option>
            </select>
          </label>
          <button
            type="button"
            onClick={() => setRan(true)}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700"
          >
            <Play className="h-4 w-4" /> {vi ? "Chạy mã" : "Run Code"}
          </button>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-2 text-sm font-semibold text-slate-700">
            2. {vi ? "Mã Python" : "Python code blueprint"}
          </p>
          <pre className="overflow-x-auto rounded-lg bg-slate-800 p-3 text-xs leading-relaxed text-slate-100">
            <span className={KW}>def</span> <span className={FN}>greet_student</span>(<span className={PARAM}>name</span>):
            {"\n    "}
            {action === "print" ? (
              <>
                <span className={KW}>print</span>(<span className={STR}>f&quot;Kia ora, {"{name}"}!&quot;</span>)
              </>
            ) : (
              <>
                <span className={KW}>return</span> <span className={STR}>f&quot;Kia ora, {"{name}"}!&quot;</span>
              </>
            )}
            {"\n\n"}
            <span className={CMT}>
              # {action === "print" ? "Calling the function" : "Calling the function and saving it"}
            </span>
            {"\nresult = greet_student("}
            <span className={STR}>&quot;{name}&quot;</span>)
          </pre>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
        <p className="mb-2 text-sm font-semibold text-slate-700">
          3. {vi ? "Màn hình & bộ nhớ biến" : "Live terminal & variable storage"}
        </p>
        <div className="min-h-[5rem] whitespace-pre-wrap rounded-lg bg-slate-900 p-3 font-mono text-sm text-emerald-400">
          {!ran
            ? vi
              ? "Màn hình trống. Nhấn “Chạy mã” ở trên."
              : 'Console is empty. Click "Run Code" above.'
            : action === "print"
              ? `> Kia ora, ${name}!`
              : vi
                ? "> [Màn hình trống: không có gì được in ra]"
                : "> [Console is blank: nothing was printed to the screen]"}
        </div>
        <div className="mt-2 rounded-lg border-l-4 border-slate-300 bg-slate-100 p-3 text-sm text-slate-700">
          <p className="font-semibold">{vi ? "Biến đã lưu:" : "Saved variable memory:"}</p>
          {!ran ? (
            <p className="text-slate-500">{vi ? "Chưa có" : "None yet"}</p>
          ) : action === "print" ? (
            <p>
              <code>result</code> = <code>None</code>{" "}
              <span className="text-rose-600">
                {vi
                  ? "(Hàm không trả gì về để lưu!)"
                  : "(The function didn't hand anything back to save!)"}
              </span>
            </p>
          ) : (
            <p>
              <code>result</code> = <code className="text-emerald-700">&quot;Kia ora, {name}!&quot;</code>{" "}
              <span className="text-sky-700">
                {vi
                  ? "(Đã lưu thành công! Sau này có thể print(result).)"
                  : "(Successfully stored! You can print(result) later.)"}
              </span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
