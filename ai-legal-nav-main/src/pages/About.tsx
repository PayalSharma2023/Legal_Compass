import React from "react";

const About: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto p-6 flex-col items-center mt-40 justify-center text-gray-800">
      <h1 className="text-3xl font-bold mb-4">About Legal Compass</h1>
      <p className="mb-4">
        Legal Compass helps you understand legal documents before signing.
        Upload contracts, rental agreements, or terms of service and get
        AI-powered summaries, risk assessments, and key points — in plain
        language.
      </p>
      <p className="mb-4">
        Our mission is to remove legal jargon barriers and make law accessible
        for everyone, whether you’re an individual or an organization.
      </p>
      <p>
        Features include document summarization, risk detection, version
        comparison, and timeline reminders — all secured and private.
      </p>
    </div>
  );
};

export default About;
