import diseaseData from "@/components/classes.json";

interface Result {
  predicted_class: string;
  probability: number;
}
interface Props {
  result: Result;
}

export default function Result({ result }: Props) {
  const diseaseInfo =
    diseaseData[result.predicted_class as keyof typeof diseaseData];
  const googleSearchUrl = `https://www.google.com/search?q=${encodeURIComponent(diseaseInfo.name)}`;

  return (
    <>
      <div className="mt-6 bg-red-50 border border-red-100 rounded-2xl p-6">
        <p className="text-xs font-semibold tracking-widest uppercase text-red-400 mb-3">
          Prediction Result
        </p>
        <div className="flex items-end justify-between mb-4">
          {/* <h2 className="text-2xl font-bold text-gray-900">
            {diseaseInfo.name}
          </h2> */}
          <a
            href={googleSearchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-2xl font-bold text-gray-900 hover:text-red-600 underline underline-offset-4 transition-colors"
          >
            {diseaseInfo.name} ↗
          </a>

          <span className="text-3xl font-bold text-red-600">
            {result.probability}%
          </span>
        </div>
        <div className="w-full bg-red-100 rounded-full h-2">
          <div
            className="bg-red-600 h-2 rounded-full transition-all duration-700"
            style={{ width: `${result.probability}%` }}
          />
        </div>
        <p className="text-s text-red-500 mt-3">
          This is not a medical diagnosis. Please consult a dermatologist.
        </p>
      </div>
    </>
  );
}
