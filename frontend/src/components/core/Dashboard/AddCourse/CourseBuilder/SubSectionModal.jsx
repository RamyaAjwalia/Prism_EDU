import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { toast } from "react-hot-toast"
import { RxCross2 } from "react-icons/rx"
import { useDispatch, useSelector } from "react-redux"

import {
  createSubSection,
  updateSubSection,
} from "../../../../../services/operations/courseDetailsAPI"

import { setCourse } from "../../../../../slices/courseSlice"
import IconBtn from "../../../../common/IconBtn"
import Upload from "../Upload"

export default function SubSectionModal({
  modalData,
  setModalData,
  add = false,
  view = false,
  edit = false,
}) {
  // safety check
  if (!modalData && !add) {
    console.warn("SubSectionModal opened with no modalData")
    return null
  }

  const {
    register,
    handleSubmit,
    setValue,
    getValues,
    formState: { errors },
  } = useForm()

  const dispatch = useDispatch()
  const [loading, setLoading] = useState(false)

  const { token } = useSelector((state) => state.auth)
  const { course } = useSelector((state) => state.course)

  // Preload form values ONLY for text fields
  useEffect(() => {
    if ((view || edit) && modalData) {
      setValue("lectureTitle", modalData.title)
      setValue("lectureDesc", modalData.description)
    }
  }, [modalData, setValue, view, edit])

  // check form changes
  const isFormUpdated = () => {
    const curr = getValues()
    return (
      curr.lectureTitle !== modalData.title ||
      curr.lectureDesc !== modalData.description ||
      typeof curr.lectureVideo === "object" ||
      typeof curr.lecturePdf === "object"
    )
  }

  // EDIT handler
  const handleEdit = async () => {
    const curr = getValues()
    const fd = new FormData()

    fd.append("sectionId", modalData.sectionId)
    fd.append("subSectionId", modalData._id)

    if (curr.lectureTitle !== modalData.title)
      fd.append("title", curr.lectureTitle)

    if (curr.lectureDesc !== modalData.description)
      fd.append("description", curr.lectureDesc)

    // upload only if new File
    if (typeof curr.lectureVideo === "object")
      fd.append("videoFile", curr.lectureVideo)

    if (typeof curr.lecturePdf === "object")
      fd.append("pdfFile", curr.lecturePdf)

    setLoading(true)
    const result = await updateSubSection(fd, token)

    if (result) {
      const updated = course.courseContent.map((sec) =>
        sec._id === modalData.sectionId ? result : sec
      )
      dispatch(setCourse({ ...course, courseContent: updated }))
    }

    setModalData(null)
    setLoading(false)
  }

  // ADD handler
  const onSubmit = async (data) => {
    if (view) return

    if (edit) {
      if (!isFormUpdated()) return toast.error("No changes made")
      return handleEdit()
    }

    // ADD MODE
    if (!data.lectureVideo && !data.lecturePdf)
      return toast.error("Upload video or PDF")

    const fd = new FormData()
    fd.append("sectionId", modalData) // modalData = sectionId in add mode
    fd.append("title", data.lectureTitle)
    fd.append("description", data.lectureDesc)

    if (data.lectureVideo) fd.append("video", data.lectureVideo)
    if (data.lecturePdf) fd.append("pdf", data.lecturePdf)

    setLoading(true)
    const result = await createSubSection(fd, token)

    if (result) {
      const updated = course.courseContent.map((sec) =>
        sec._id === modalData ? result : sec
      )
      dispatch(setCourse({ ...course, courseContent: updated }))
    }

    setModalData(null)
    setLoading(false)
  }

  return (
    <div className="fixed inset-0 z-[1000] grid h-screen w-screen place-items-center overflow-auto bg-white bg-opacity-10 backdrop-blur-sm">
      <div className="my-10 w-11/12 max-w-[700px] rounded-lg border border-richblack-400 bg-richblack-800">

        <div className="flex items-center justify-between rounded-t-lg bg-richblack-700 p-5">
          <p className="text-xl font-semibold text-richblack-5">
            {view ? "Viewing" : edit ? "Editing" : "Adding"} Lecture
          </p>
          <button onClick={() => (!loading ? setModalData(null) : {})}>
            <RxCross2 className="text-2xl text-richblack-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 px-8 py-10">
          <Upload
            name="lectureVideo"
            label="Lecture Video (Optional)"
            register={register}
            setValue={setValue}
            errors={errors}
            video
            viewData={view && modalData?.videoUrl}
            editData={edit && modalData?.videoUrl}
          />

          <Upload
            name="lecturePdf"
            label="Lecture PDF (Optional)"
            register={register}
            setValue={setValue}
            errors={errors}
            pdf
            viewData={view && modalData?.pdfUrl}
            editData={edit && modalData?.pdfUrl}
          />

          <p className="text-xs text-richblack-400">
            * Must upload at least one: Video or PDF.
          </p>

          {/* Title */}
          <div className="flex flex-col space-y-2">
            <label className="text-sm text-richblack-5">
              Lecture Title <sup className="text-pink-200">*</sup>
            </label>
            <input
              disabled={view || loading}
              {...register("lectureTitle", { required: true })}
              className="form-style w-full"
              placeholder="Enter lecture title"
            />
            {errors.lectureTitle && (
              <span className="ml-2 text-xs text-pink-200">
                Title is required
              </span>
            )}
          </div>

          {/* Description */}
          <div className="flex flex-col space-y-2">
            <label className="text-sm text-richblack-5">
              Lecture Description <sup className="text-pink-200">*</sup>
            </label>
            <textarea
              disabled={view || loading}
              {...register("lectureDesc", { required: true })}
              className="form-style min-h-[130px] w-full"
              placeholder="Enter lecture description"
            />
            {errors.lectureDesc && (
              <span className="ml-2 text-xs text-pink-200">
                Description is required
              </span>
            )}
          </div>

          {!view && (
            <div className="flex justify-end">
              <IconBtn
                disabled={loading}
                text={loading ? "Loading..." : edit ? "Save Changes" : "Save"}
              />
            </div>
          )}
        </form>
      </div>
    </div>
  )
}
