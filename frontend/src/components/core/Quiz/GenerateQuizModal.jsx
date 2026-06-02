import { useState } from "react";
import { useForm } from "react-hook-form";
import { RxCross2 } from "react-icons/rx";
import IconBtn from "../../common/IconBtn";

export default function GenerateQuizModal({ onClose, onGenerate }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const [loading, setLoading] = useState(false);

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await onGenerate({
        title: data.title,
        description: data.description,
        numQuestions: parseInt(data.numQuestions) || 5,
        difficulty: data.difficulty || "medium",
        timeLimit: parseInt(data.timeLimit) || 30,
      });
    } catch (error) {
      console.error("Error generating quiz:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[1000] !mt-0 grid h-screen w-screen place-items-center overflow-auto bg-white bg-opacity-10 backdrop-blur-sm">
      <div className="my-10 w-11/12 max-w-[600px] rounded-lg border border-richblack-400 bg-richblack-800">
        {/* Modal Header */}
        <div className="flex items-center justify-between rounded-t-lg bg-richblack-700 p-5">
          <p className="text-xl font-semibold text-richblack-5">
            Generate Quiz with AI
          </p>
          <button onClick={onClose}>
            <RxCross2 className="text-2xl text-richblack-5" />
          </button>
        </div>

        {/* Modal Body */}
        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4">
          <div>
            <label className="text-sm font-medium text-richblack-5">
              Quiz Title <span className="text-pink-200">*</span>
            </label>
            <input
              type="text"
              {...register("title", { required: "Title is required" })}
              placeholder="Enter quiz title"
              className="w-full mt-2 rounded-lg bg-richblack-700 p-3 text-richblack-5 border border-richblack-600 focus:border-yellow-50 focus:outline-none"
            />
            {errors.title && (
              <p className="text-pink-200 text-xs mt-1">{errors.title.message}</p>
            )}
          </div>

          <div>
            <label className="text-sm font-medium text-richblack-5">
              Description (Optional)
            </label>
            <textarea
              {...register("description")}
              placeholder="Enter quiz description"
              rows={3}
              className="w-full mt-2 rounded-lg bg-richblack-700 p-3 text-richblack-5 border border-richblack-600 focus:border-yellow-50 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-richblack-5">
                Number of Questions
              </label>
              <input
                type="number"
                {...register("numQuestions", {
                  min: 1,
                  max: 20,
                  valueAsNumber: true,
                })}
                defaultValue={5}
                min={1}
                max={20}
                className="w-full mt-2 rounded-lg bg-richblack-700 p-3 text-richblack-5 border border-richblack-600 focus:border-yellow-50 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-richblack-5">
                Time Limit (minutes)
              </label>
              <input
                type="number"
                {...register("timeLimit", {
                  min: 5,
                  max: 120,
                  valueAsNumber: true,
                })}
                defaultValue={30}
                min={5}
                max={120}
                className="w-full mt-2 rounded-lg bg-richblack-700 p-3 text-richblack-5 border border-richblack-600 focus:border-yellow-50 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-richblack-5">
              Difficulty Level
            </label>
            <select
              {...register("difficulty")}
              defaultValue="medium"
              className="w-full mt-2 rounded-lg bg-richblack-700 p-3 text-richblack-5 border border-richblack-600 focus:border-yellow-50 focus:outline-none"
            >
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </div>

          <div className="flex items-center gap-4 pt-4">
            <IconBtn
              type="submit"
              text={loading ? "Generating..." : "Generate Quiz"}
              disabled={loading}
            />
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-md bg-richblack-200 text-richblack-900 hover:bg-richblack-900 hover:text-richblack-200 py-[8px] px-[20px] font-semibold duration-300"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

