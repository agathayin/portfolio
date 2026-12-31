"use client";
import { useState } from "react";
import { MAX_RESOLUTION } from "../store";

const IDEAS = ["Read ten pages", "Walk outside", "Call someone I love"];

type Props = { initial: string; onSave: (resolution: string) => void; onCancel?: () => void };

export function ResolutionForm({ initial, onSave, onCancel }: Props) {
  const [text, setText] = useState(initial);
  const value = text.trim();

  return (
    <form
      className="mt-5 max-w-lg"
      onSubmit={(e) => {
        e.preventDefault();
        if (value) onSave(value);
      }}
    >
      <label htmlFor="resolution" className="block font-semibold">
        What will you do every day in 2027?
      </label>
      <div className="mt-2 flex flex-wrap gap-2">
        <input
          id="resolution"
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={MAX_RESOLUTION}
          autoComplete="off"
          required
          className="h-12 min-w-0 flex-1 basis-40 border-2 border-[#8F97D0] bg-[#0B0E2A] px-4 text-lg text-white focus:border-[#FFD25E] focus:outline-none"
        />
        <button
          type="submit"
          className="h-12 bg-[#FFD25E] px-5 font-semibold text-[#0B0E2A] hover:bg-white focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Switch it on
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} className="h-12 px-3 font-semibold underline underline-offset-4 hover:text-[#FFD25E]">
            Cancel
          </button>
        )}
      </div>
      {!initial && (
        <div className="mt-2 flex flex-wrap items-center gap-x-4 text-[#E4E6FF]">
          <span>Try</span>
          {IDEAS.map((idea) => (
            <button
              key={idea}
              type="button"
              onClick={() => setText(idea)}
              className="min-h-11 underline max-sm:last:hidden decoration-[#8F97D0] underline-offset-4 hover:text-[#FFD25E]"
            >
              {idea}
            </button>
          ))}
        </div>
      )}
    </form>
  );
}
