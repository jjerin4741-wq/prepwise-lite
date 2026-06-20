"use client";

import { useState } from "react";

export default function StudyForm() {
  const [subject, setSubject] = useState("");
  const [topics, setTopics] = useState("");
  const [examDate, setExamDate] = useState("");

  return (
    <div className="max-w-lg mx-auto p-6">

      <input
        className="border p-2 w-full mb-3"
        placeholder="Enter Subject"
        onChange={(e) => setSubject(e.target.value)}
      />

      <textarea
        className="border p-2 w-full mb-3"
        placeholder="Enter Topics"
        onChange={(e) => setTopics(e.target.value)}
      />

      <input
        type="date"
        className="border p-2 w-full mb-3"
        onChange={(e) => setExamDate(e.target.value)}
      />

      <button className="bg-blue-500 text-white p-2 rounded">
        Generate Plan
      </button>

    </div>
  );
}
const [plan, setPlan] = useState("");
const generatePlan = async () => {

  const response = await fetch("/api/generate", {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify({
      subject,
      topics,
      examDate,
    }),
  });

  const data = await response.json();

  setPlan(data.plan);
};<button
 onClick={generatePlan}
 className="bg-blue-500 text-white p-2 rounded"
>
 Generate Plan
</button>
<div className="mt-5 whitespace-pre-wrap">
  {plan}
</div>