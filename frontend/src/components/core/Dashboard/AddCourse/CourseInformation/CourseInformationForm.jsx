import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-hot-toast";
import { MdNavigateNext } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";

import {
  addCourseDetails,
  editCourseDetails,
  fetchCourseCategories,
} from "../../../../../services/operations/courseDetailsAPI";
import { addCategory } from "../../../../../services/operations/categoryAPI";
import { setCourse, setStep } from "../../../../../slices/courseSlice";
import { COURSE_STATUS } from "../../../../../utils/constants";
import IconBtn from "../../../../common/IconBtn";
import Upload from "../Upload";
import ChipInput from "./ChipInput";
import RequirementsField from "./RequirementField";

export default function CourseInformationForm() {
  const {
    register,
    handleSubmit,
    setValue,
    getValues,
    formState: { errors },
  } = useForm();

  const dispatch = useDispatch();
  const { token } = useSelector((state) => state.auth);
  const { course, editCourse } = useSelector((state) => state.course);

  const [loading, setLoading] = useState(false);
  const [courseCategories, setCourseCategories] = useState([]);
  const [showAddCategoryModal, setShowAddCategoryModal] = useState(false); // ✅ modal state
  const [newCategory, setNewCategory] = useState("");

  useEffect(() => {
    getCategories();

    if (editCourse) {
      setValue("courseTitle", course.courseName);
      setValue("courseShortDesc", course.courseDescription);
      setValue("courseTags", course.tag);
      setValue("courseBenefits", course.whatYouWillLearn);
      setValue("courseCategory", course.category);
      setValue("courseRequirements", course.instructions);
      setValue("courseImage", course.thumbnail);
    }
  }, []);

  const getCategories = async () => {
    setLoading(true);
    const categories = await fetchCourseCategories();
    if (categories?.length > 0) {
      setCourseCategories(categories);
    }
    setLoading(false);
  };

  const isFormUpdated = () => {
    const currentValues = getValues();
    if (
      currentValues.courseTitle !== course.courseName ||
      currentValues.courseShortDesc !== course.courseDescription ||
      currentValues.courseTags.toString() !== course.tag.toString() ||
      currentValues.courseBenefits !== course.whatYouWillLearn ||
      currentValues.courseCategory._id !== course.category._id ||
      currentValues.courseRequirements.toString() !==
      course.instructions.toString() ||
      currentValues.courseImage !== course.thumbnail
    ) {
      return true;
    }
    return false;
  };

  // 🧩 Handle new category addition
  const handleAddCategory = async () => {
    if (!newCategory.trim()) {
      toast.error("Please enter a category name.");
      return;
    }

    try {
      setLoading(true);
      const response = await addCategory(newCategory.trim(), token);
      if (response?.success) {
        // Toast is already shown by addCategory function, just refresh and select
        setNewCategory("");
        setShowAddCategoryModal(false);
        await getCategories(); // refresh list
        // Automatically select the newly added category
        if (response?.data?._id) {
          setValue("courseCategory", response.data._id);
        }
      }
      // Error handling is done by addCategory function
    } catch (err) {
      console.error(err);
      // Error toast is already shown by addCategory function
    } finally {
      setLoading(false);
    }
  };

  // 🧾 Form submit
  const onSubmit = async (data) => {
    if (editCourse) {
      if (isFormUpdated()) {
        const currentValues = getValues();
        const formData = new FormData();

        formData.append("courseId", course._id);
        if (currentValues.courseTitle !== course.courseName)
          formData.append("courseName", data.courseTitle);
        if (currentValues.courseShortDesc !== course.courseDescription)
          formData.append("courseDescription", data.courseShortDesc);
        if (currentValues.courseTags.toString() !== course.tag.toString())
          formData.append("tag", JSON.stringify(data.courseTags));
        if (currentValues.courseBenefits !== course.whatYouWillLearn)
          formData.append("whatYouWillLearn", data.courseBenefits);
        if (currentValues.courseCategory._id !== course.category._id)
          formData.append("category", data.courseCategory);
        if (
          currentValues.courseRequirements.toString() !==
          course.instructions.toString()
        )
          formData.append(
            "instructions",
            JSON.stringify(data.courseRequirements)
          );
        if (currentValues.courseImage !== course.thumbnail)
          formData.append("thumbnailImage", data.courseImage);

        setLoading(true);
        const result = await editCourseDetails(formData, token);
        setLoading(false);
        if (result) {
          dispatch(setStep(2));
          dispatch(setCourse(result));
        }
      } else {
        toast.error("No changes made to the form");
      }
      return;
    }

    // First-time course creation
    const formData = new FormData();
    formData.append("courseName", data.courseTitle);
    formData.append("courseDescription", data.courseShortDesc);
    formData.append("tag", JSON.stringify(data.courseTags));
    formData.append("whatYouWillLearn", data.courseBenefits);
    formData.append("category", data.courseCategory);
    formData.append("status", COURSE_STATUS.DRAFT);
    formData.append("instructions", JSON.stringify(data.courseRequirements));
    formData.append("thumbnailImage", data.courseImage);
    setLoading(true);
    const result = await addCourseDetails(formData, token);
    if (result) {
      dispatch(setStep(2));
      dispatch(setCourse(result));
    }
    setLoading(false);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-8 rounded-md border border-richblack-700 bg-richblack-800 p-6"
    >
      {/* Course Title */}
      <div className="flex flex-col space-y-2">
        <label className="text-sm text-richblack-5" htmlFor="courseTitle">
          Course Title <sup className="text-pink-200">*</sup>
        </label>
        <input
          id="courseTitle"
          placeholder="Enter Course Title"
          {...register("courseTitle", { required: true })}
          className="form-style w-full"
        />
        {errors.courseTitle && (
          <span className="ml-2 text-xs text-pink-200">
            Course title is required
          </span>
        )}
      </div>

      {/* Course Description */}
      <div className="flex flex-col space-y-2">
        <label className="text-sm text-richblack-5" htmlFor="courseShortDesc">
          Course Short Description <sup className="text-pink-200">*</sup>
        </label>
        <textarea
          id="courseShortDesc"
          placeholder="Enter Description"
          {...register("courseShortDesc", { required: true })}
          className="form-style min-h-[130px] w-full resize-none"
        />
        {errors.courseShortDesc && (
          <span className="ml-2 text-xs text-pink-200">
            Description is required
          </span>
        )}
      </div>

      {/* Course Category */}
      <div className="flex flex-col space-y-2">
        <label className="text-sm text-richblack-5" htmlFor="courseCategory">
          Course Category <sup className="text-pink-200">*</sup>
        </label>

        <div className="flex gap-2">
          <select
            {...register("courseCategory", { required: true })}
            defaultValue=""
            id="courseCategory"
            className="form-style w-full cursor-pointer"
          >
            <option value="" disabled>
              Choose a Category
            </option>
            {!loading &&
              courseCategories?.map((category, indx) => (
                <option key={indx} value={category?._id}>
                  {category?.name}
                </option>
              ))}
          </select>

          <button
            type="button"
            onClick={() => setShowAddCategoryModal(true)}
            className="bg-yellow-50 text-richblack-900 px-3 py-2 rounded-md font-semibold hover:bg-yellow-100"
          >
            + Add
          </button>
        </div>
        {errors.courseCategory && (
          <span className="ml-2 text-xs text-pink-200">
            Course Category is required
          </span>
        )}
      </div>

      {/* Modal for Adding Category */}
      {showAddCategoryModal && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
          <div className="bg-richblack-800 p-6 rounded-lg w-[400px] shadow-lg border border-richblack-700">
            <h2 className="text-xl font-semibold text-richblack-5 mb-4">
              Add New Category
            </h2>
            <input
              type="text"
              placeholder="Enter category name"
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              className="form-style w-full mb-4"
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowAddCategoryModal(false)}
                className="bg-richblack-600 px-4 py-2 rounded-md text-richblack-25"
              >
                Cancel
              </button>
              <button
                onClick={handleAddCategory}
                className="bg-yellow-50 px-4 py-2 rounded-md text-richblack-900 font-semibold"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Tags */}
      <ChipInput
        label="Tags"
        name="courseTags"
        placeholder="Enter Tags and press Enter or Comma"
        register={register}
        errors={errors}
        setValue={setValue}
      />

      {/* Thumbnail */}
      <Upload
        name="courseImage"
        label="Course Thumbnail"
        register={register}
        setValue={setValue}
        errors={errors}
        editData={editCourse ? course?.thumbnail : null}
      />

      {/* Benefits */}
      <div className="flex flex-col space-y-2">
        <label className="text-sm text-richblack-5" htmlFor="courseBenefits">
          Benefits of the course <sup className="text-pink-200">*</sup>
        </label>
        <textarea
          id="courseBenefits"
          placeholder="Enter benefits of the course"
          {...register("courseBenefits", { required: true })}
          className="form-style resize-none min-h-[130px] w-full"
        />
      </div>

      {/* Requirements */}
      <RequirementsField
        name="courseRequirements"
        label="Requirements / Instructions"
        register={register}
        setValue={setValue}
        errors={errors}
      />

      {/* Next Button */}
      <div className="flex justify-end gap-x-2">
        {editCourse && (
          <button
            onClick={() => dispatch(setStep(2))}
            disabled={loading}
            className="bg-richblack-600 px-4 py-2 rounded-md text-richblack-25 hover:bg-richblack-700"
          >
            Continue Without Saving
          </button>
        )}
        <IconBtn disabled={loading} text={!editCourse ? "Next" : "Save Changes"}>
          <MdNavigateNext />
        </IconBtn>
      </div>
    </form>
  );
}
