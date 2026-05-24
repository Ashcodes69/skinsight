"use client";

// Import your raw JSON data mapping directly
import diseaseData from "@/components/classes.json";

export default function Supported() {
  // Turn the JSON object into a list we can loop over dynamically
  const diseases = Object.entries(diseaseData); 

  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-2xl mx-auto px-6 py-16">
        <div className="mb-10 text-center">
          <span className="inline-block bg-red-50 text-red-600 text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded-full mb-4">
            {diseases.length} Conditions
          </span>
          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            Supported <span className="text-red-600">Diseases</span>
          </h1>
          <p className="text-gray-500 text-base">
            Our model is trained to detect the following skin conditions. Click any item to search for more details.
          </p>
        </div>

        <div className="space-y-3">
          {diseases.map(([code, details]) => {
            // Generates URL dynamically from JSON property values
            const googleSearchUrl = `https://www.google.com/search?q=${encodeURIComponent(details.name)}`;

            return (
              <a
                key={code}
                href={googleSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 p-5 rounded-2xl border border-red-100 hover:border-red-300 hover:bg-red-50/70 transition-all duration-200 group block"
              >
                <span className="min-w-[48px] text-center bg-red-600 text-white text-xs font-bold py-1 px-2 rounded-lg mt-0.5 group-hover:bg-red-700 transition-colors">
                  {code}
                </span>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-red-600 transition-colors flex items-center gap-1.5">
                    {details.name}
                    <svg className="w-3.5 h-3.5 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{details.description}</p>
                </div>
              </a>
            );
          })}
        </div>

        <div className="mt-10 p-5 bg-red-50 border border-red-100 rounded-2xl">
          <p className="text-sm text-gray-500 text-center leading-relaxed">
            SkinSight is an educational tool only and does not provide medical advice.
            Always consult a qualified dermatologist for diagnosis and treatment.
          </p>
        </div>
      </div>
    </main>
  );
}
