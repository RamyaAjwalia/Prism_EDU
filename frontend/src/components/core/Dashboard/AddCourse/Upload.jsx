import { useEffect, useRef, useState } from "react"
import { useDropzone } from "react-dropzone"
import { FiUploadCloud } from "react-icons/fi"
import { useSelector } from "react-redux"

import "video-react/dist/video-react.css"
import { Player } from "video-react"



export default function Upload({ name, label, register, setValue, errors, video = false, pdf = false, zip = false, viewData = null, editData = null, required = false }) {
  // const { course } = useSelector((state) => state.course)
  const [selectedFile, setSelectedFile] = useState(null)
  const [previewSource, setPreviewSource] = useState(viewData ? viewData : editData ? editData : "")
  const inputRef = useRef(null)

  const onDrop = (acceptedFiles, rejectedFiles) => {
    console.log('onDrop called', acceptedFiles, rejectedFiles)
    const file = acceptedFiles[0]
    if (file) {
      console.log('File selected:', file.name)
      previewFile(file)
      setSelectedFile(file)
    } else if (rejectedFiles && rejectedFiles.length > 0) {
      console.error('File rejected:', rejectedFiles)
    }
  }

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: pdf && zip
      ? { "application/pdf": [".pdf"], "application/zip": [".zip"], "application/x-zip-compressed": [".zip"] }
      : pdf
      ? { "application/pdf": [".pdf"] }
      : zip
      ? { "application/zip": [".zip"], "application/x-zip-compressed": [".zip"] }
      : !video
      ? { "image/*": [".jpeg", ".jpg", ".png"] }
      : { "video/*": [".mp4"] },
    onDrop,
    noClick: false,
    noKeyboard: false,
    multiple: false,
  })

  const previewFile = (file) => {
    // console.log(file)
    const reader = new FileReader()
    reader.readAsDataURL(file)
    reader.onloadend = () => {
      setPreviewSource(reader.result)
    }
  }

  useEffect(() => {
    register(name, { required: required }) // Use required prop
  }, [register, name, required])


  useEffect(() => {
    setValue(name, selectedFile)
  }, [selectedFile, setValue])

  return (
    <div className="flex flex-col space-y-2">
      <label className="text-sm text-richblack-5" htmlFor={name}>
        {label} {!viewData && !label.toLowerCase().includes("optional") && <sup className="text-pink-200">*</sup>}
      </label>

      <div
        {...getRootProps({ className: 'dropzone' })}
        className={`${isDragActive ? "bg-richblack-600" : "bg-richblack-700"}
         flex min-h-[250px] cursor-pointer items-center justify-center rounded-md border-2 border-dotted border-richblack-500`}
      >
        <input {...getInputProps()} />
        {previewSource ? (
          <div className="flex w-full flex-col p-6 relative">
            {pdf || zip ? (
              <div className="flex flex-col items-center justify-center p-8">
                <div className="mb-4 text-6xl">{zip ? "📦" : "📄"}</div>
                <p className="text-richblack-5">{selectedFile?.name || (zip ? "ZIP File" : "PDF File")}</p>
                {viewData && !zip && (
                  <a
                    href={viewData}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 text-yellow-50 underline"
                    onClick={(e) => e.stopPropagation()}
                  >
                    View PDF
                  </a>
                )}
              </div>
            ) : !video ? (
              <img
                src={previewSource}
                alt="Preview"
                className="h-full w-full rounded-md object-cover pointer-events-none"
              />
            ) : (
              <div className="pointer-events-none">
                <Player aspectRatio="16:9" playsInline src={previewSource} />
              </div>
            )}

            <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-0 hover:bg-opacity-50 transition-all rounded-md pointer-events-none">
              <p className="text-white opacity-0 hover:opacity-100 text-sm font-semibold">
                Click to change file
              </p>
            </div>

            {!viewData && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  e.preventDefault()
                  setPreviewSource("")
                  setSelectedFile(null)
                  setValue(name, null)
                }}
                className="mt-3 text-richblack-400 underline z-10 relative"
              >
                Cancel
              </button>
            )}
          </div>
        ) : (
          <div className="flex w-full flex-col items-center p-6 pointer-events-none">
            <div className="grid aspect-square w-14 place-items-center rounded-full bg-pure-greys-800">
              <FiUploadCloud className="text-2xl text-yellow-50" />
            </div>
            <p className="mt-2 max-w-[200px] text-center text-sm text-richblack-200">
              Drag and drop {pdf && zip ? "a PDF or ZIP" : pdf ? "a PDF" : zip ? "a ZIP" : !video ? "an image" : "a video"}, or click to{" "}
              <span className="font-semibold text-yellow-50">Browse</span> a
              file
            </p>
            {!pdf && !zip && (
              <ul className="mt-10 flex list-disc justify-between space-x-12 text-center  text-xs text-richblack-200">
                <li>Aspect ratio 16:9</li>
                <li>Recommended size 1024x576</li>
              </ul>
            )}
          </div>
        )}
      </div>

      {errors[name] && (
        <span className="ml-2 text-xs tracking-wide text-pink-200">
          {label} is required
        </span>
      )}
    </div>
  )
}