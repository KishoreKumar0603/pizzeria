import { useState, useEffect } from "react";
import { FaStar } from "react-icons/fa";

const satisfactionOptions = ["Excellent", "Good", "Average", "Poor"];

const OrderSuccessModal = ({ open, onClose }) => {
  const [rating, setRating] = useState(0);
  const [satisfaction, setSatisfaction] = useState("");
  const [comments, setComments] = useState("");

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [open]);

  if (!open) return null;

  const resetForm = () => {
    setRating(0);
    setSatisfaction("");
    setComments("");
  };

  const handleSubmit = () => {
    if (rating === 0) {
      alert("Please provide a rating.");
      return;
    }

    if (!satisfaction) {
      alert("Please select your satisfaction level.");
      return;
    }

    alert("Thank you for your valuable feedback!");

    resetForm();
    onClose();
  };

  const handleSkip = () => {
    resetForm();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50">
      <div className="flex min-h-screen items-center justify-center overflow-y-auto p-6">
        <div className="w-full max-w-xl max-h-[90vh]  rounded-xl bg-white p-8 shadow-2xl">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-green-600">
              Order Completed!
            </h2>

            <p className="mt-3 text-gray-600">
              Thank you for ordering from Pizzeria.
            </p>

            <p className="mb-6 text-gray-600">
              Your delicious pizza is now being prepared.
            </p>
          </div>

          <div className="mb-5">
            <h3 className="mb-3 text-lg font-semibold">Rate Your Experience</h3>

            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <FaStar
                  key={star}
                  size={34}
                  onClick={() => setRating(star)}
                  className={`cursor-pointer transition-colors duration-200 ${
                    star <= rating ? "text-yellow-400" : "text-gray-300"
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="mb-5">
            <h3 className="mb-3 text-lg font-semibold">Satisfaction</h3>

            <div className="grid grid-cols-2 gap-3">
              {satisfactionOptions.map((option) => (
                <label
                  key={option}
                  className={`flex cursor-pointer items-center gap-2 rounded-lg border p-3 transition ${
                    satisfaction === option
                      ? "border-amber-500 bg-amber-50"
                      : "border-gray-300"
                  }`}
                >
                  <input
                    type="radio"
                    value={option}
                    checked={satisfaction === option}
                    onChange={(e) => setSatisfaction(e.target.value)}
                  />

                  {option}
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-2 block text-lg font-semibold">Comments</label>

            <textarea
              rows={4}
              value={comments}
              onChange={(e) => setComments(e.target.value)}
              placeholder="Tell us about your experience..."
              className="h-32 w-full resize-none rounded-lg border border-gray-300 p-3 outline-none transition focus:border-amber-500"
            />
          </div>

          <div className="mt-6 flex justify-end gap-4">
            <button
              onClick={handleSkip}
              className="rounded-lg bg-gray-500 px-6 py-2 text-white transition hover:bg-gray-600"
            >
              Skip
            </button>

            <button
              onClick={handleSubmit}
              className="rounded-lg bg-amber-500 px-6 py-2 font-semibold text-white transition hover:bg-amber-600"
            >
              Submit Feedback
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccessModal;
