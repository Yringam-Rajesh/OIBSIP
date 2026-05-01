import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

const statusSteps = [
  { step: 1, title: "Order Received" },
  { step: 2, title: "In Kitchen" },
  { step: 3, title: "Out for Delivery" },
  { step: 4, title: "Delivered" },
];

export default function Tracking() {
  const { id } = useParams();
  const [currentStep, setCurrentStep] = useState(1);

  // Demo tracking progress
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentStep((prev) =>
        prev < 4 ? prev + 1 : 4
      );
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white px-4 py-10">
      <div className="max-w-2xl mx-auto">

        {/* Header */}
        <h1 className="text-4xl font-bold text-center mb-3">
          Order Tracking 🚚
        </h1>

        <p className="text-center text-slate-400 mb-10">
          Order ID: {id || "N/A"}
        </p>

        {/* Steps */}
        <div className="space-y-5">
          {statusSteps.map((item) => {
            const completed =
              item.step <= currentStep;

            const active =
              item.step === currentStep;

            return (
              <div
                key={item.step}
                className={`card border-l-4 ${
                  completed
                    ? "border-green-500"
                    : "border-slate-700"
                }`}
              >
                <div className="flex items-center gap-4">

                  {/* Circle */}
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                      completed
                        ? "bg-green-500 text-white"
                        : "bg-slate-700 text-slate-300"
                    }`}
                  >
                    {item.step}
                  </div>

                  {/* Text */}
                  <div className="flex-1">
                    <h2 className="text-xl font-semibold">
                      {item.title}
                    </h2>

                    {completed && (
                      <p className="text-green-400 text-sm">
                        ✓ Completed
                      </p>
                    )}

                    {active &&
                      currentStep !== 4 && (
                        <p className="text-yellow-400 text-sm">
                          In Progress...
                        </p>
                      )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Current Status */}
        <div className="card mt-8 text-center">
          <p className="text-slate-300">
            Current Status
          </p>

          <h2 className="text-2xl font-bold text-amber-400 mt-2">
            {
              statusSteps[currentStep - 1]
                ?.title
            }
          </h2>
        </div>

        {/* Buttons */}
        <div className="grid md:grid-cols-2 gap-4 mt-8">
          <Link
            to="/orders"
            className="btn-primary text-center py-3"
          >
            Back to Orders
          </Link>

          <Link
            to="/"
            className="btn-gold text-center py-3"
          >
            Order More Pizza 🍕
          </Link>
        </div>
      </div>
    </div>
  );
}