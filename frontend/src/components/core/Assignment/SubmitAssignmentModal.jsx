import { useState } from "react";
import { useForm } from "react-hook-form";
import { RxCross2 } from "react-icons/rx";
import { useSelector } from "react-redux";
import { submitAssignment } from "../../../services/operations/assignmentAPI";
import IconBtn from "../../common/IconBtn";
import Upload from "../../core/Dashboard/AddCourse/Upload";

export default function SubmitAssignmentModal({ assignment, onClose }) {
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
      formData.append("submissionFile", data.submissionFile);

      await submitAssignment(token, assignment._id, formData);
      onClose();
    } catch (error) {
      console.error("Error submitting assignment:", error);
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
            Submit Assignment: {assignment.title}
          </p>
          <button onClick={onClose} disabled={loading}>
            <RxCross2 className="text-2xl text-richblack-5" />
          </button>
        </div>

        {/* Modal Body */}
        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4">
          <div>
            <Upload
              name="submissionFile"
              label="Submission File (PDF or ZIP)"
              register={register}
              setValue={setValue}
              errors={errors}
              pdf={true}
              zip={true}
              required={true}
            />
            {errors.submissionFile && (
              <p className="text-pink-200 text-xs mt-1">{errors.submissionFile.message}</p>
            )}
          </div>

          <div className="flex items-center gap-4 pt-4">
            <IconBtn
              type="submit"
              text={loading ? "Submitting..." : "Submit Assignment"}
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
