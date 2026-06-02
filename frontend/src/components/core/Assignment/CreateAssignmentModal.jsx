import { useState } from "react";
import { useForm } from "react-hook-form";
import { RxCross2 } from "react-icons/rx";
import { useSelector } from "react-redux";
import { createAssignment } from "../../../services/operations/assignmentAPI";
import IconBtn from "../../common/IconBtn";
import Upload from "../../core/Dashboard/AddCourse/Upload";

export default function CreateAssignmentModal({ courseId, onClose }) {
  const { token } = useSelector((state) => state.auth);
  const [loading, setLoading] = useState(false);
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("courseId", courseId);
      formData.append("title", data.title);
      formData.append("description", data.description || "");
      formData.append("dueDate", data.dueDate);
      formData.append("maxMarks", data.maxMarks);
      if (data.assignmentFile) {
        formData.append("assignmentFile", data.assignmentFile);
      }

      await createAssignment(token, formData);
      onClose();
    } catch (error) {
      console.error("Error creating assignment:", error);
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
            Create Assignment
          </p>
          <button onClick={onClose} disabled={loading}>
            <RxCross2 className="text-2xl text-richblack-5" />
          </button>
        </div>

        {/* Modal Body */}
        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4">
          <div>
            <label className="text-sm font-medium text-richblack-5">
              Assignment Title <span className="text-pink-200">*</span>
            </label>
            <input
              type="text"
              {...register("title", { required: "Title is required" })}
              placeholder="Enter assignment title"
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
              placeholder="Enter assignment description"
              rows={3}
              className="w-full mt-2 rounded-lg bg-richblack-700 p-3 text-richblack-5 border border-richblack-600 focus:border-yellow-50 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-richblack-5">
                Due Date <span className="text-pink-200">*</span>
              </label>
              <input
                type="datetime-local"
                {...register("dueDate", { required: "Due date is required" })}
                className="w-full mt-2 rounded-lg bg-richblack-700 p-3 text-richblack-5 border border-richblack-600 focus:border-yellow-50 focus:outline-none"
              />
              {errors.dueDate && (
                <p className="text-pink-200 text-xs mt-1">{errors.dueDate.message}</p>
              )}
            </div>

            <div>
              <label className="text-sm font-medium text-richblack-5">
                Max Marks <span className="text-pink-200">*</span>
              </label>
              <input
                type="number"
                {...register("maxMarks", { 
                  required: "Max marks is required",
                  min: { value: 1, message: "Must be at least 1" }
                })}
                placeholder="100"
                min="1"
                className="w-full mt-2 rounded-lg bg-richblack-700 p-3 text-richblack-5 border border-richblack-600 focus:border-yellow-50 focus:outline-none"
              />
              {errors.maxMarks && (
                <p className="text-pink-200 text-xs mt-1">{errors.maxMarks.message}</p>
              )}
            </div>
          </div>

          <div>
            <Upload
              name="assignmentFile"
              label="Assignment File (PDF or ZIP) (Optional)"
              register={register}
              setValue={setValue}
              errors={errors}
              pdf={true}
              zip={true}
            />
          </div>

          <div className="flex items-center gap-4 pt-4">
            <IconBtn
              type="submit"
              text={loading ? "Creating..." : "Create Assignment"}
              disabled={loading}
            />
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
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
