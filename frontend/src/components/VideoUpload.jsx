import { useEffect, useRef, useState } from 'react'
import { Check, Film, UploadCloud } from 'lucide-react'
import ErrorMessage from './ErrorMessage'
import VideoPreview from './VideoPreview'
import formatFileSize from '../utils/formatFileSize'

const ACCEPTED_TYPES = '.mp4,.mov,.webm,video/mp4,video/quicktime,video/webm'
const SUPPORTED_EXTENSIONS = /\.(mp4|mov|webm)$/i
const DEFAULT_MAX_FILE_SIZE = 500 * 1024 * 1024

function VideoUpload({ children, onFileSelected = () => {}, maxFileSize = DEFAULT_MAX_FILE_SIZE }) {
  const [file, setFile] = useState(null)
  const [fileError, setFileError] = useState('')
  const [previewUrl, setPreviewUrl] = useState('')
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef(null)
  const previewUrlRef = useRef('')

  useEffect(() => {
    return () => {
      if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current)
    }
  }, [])

  function clearSelectedFile() {
    if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current)
    previewUrlRef.current = ''
    setPreviewUrl('')
    setFile(null)
    onFileSelected(null)
  }

  function chooseFile(candidate) {
    if (!candidate) return

    if (!SUPPORTED_EXTENSIONS.test(candidate.name)) {
      clearSelectedFile()
      setFileError('That format is not supported yet. Choose an MP4, MOV or WebM video.')
      return
    }

    if (candidate.size === 0) {
      clearSelectedFile()
      setFileError('This video file is empty. Choose a video with content to continue.')
      return
    }

    if (candidate.size > maxFileSize) {
      clearSelectedFile()
      setFileError(`This video is larger than ${formatFileSize(maxFileSize)}. Choose a smaller file to continue.`)
      return
    }

    if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current)
    const url = URL.createObjectURL(candidate)
    previewUrlRef.current = url
    setPreviewUrl(url)
    setFileError('')
    setFile(candidate)
    onFileSelected(candidate)
  }

  function handleFileInputChange(event) {
    chooseFile(event.target.files[0])
    event.target.value = ''
  }

  function handleDrop(event) {
    event.preventDefault()
    setIsDragging(false)
    chooseFile(event.dataTransfer.files[0])
  }

  function removeFile() {
    clearSelectedFile()
    setFileError('')
  }

  return (
    <section
      className={`upload-card${isDragging ? ' is-dragging' : ''}`}
      onDragEnter={(event) => { event.preventDefault(); setIsDragging(true) }}
      onDragOver={(event) => event.preventDefault()}
      onDragLeave={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsDragging(false)
      }}
      onDrop={handleDrop}
    >
      <input
        accept={ACCEPTED_TYPES}
        aria-label="Choose a cooking video"
        className="visually-hidden"
        onChange={handleFileInputChange}
        ref={fileInputRef}
        type="file"
      />
      {file ? (
        <VideoPreview
          file={file}
          onRemove={removeFile}
          onReplace={() => fileInputRef.current?.click()}
          previewUrl={previewUrl}
        />
      ) : (
        <div className="dropzone">
          <span className="upload-icon"><UploadCloud aria-hidden="true" size={27} /></span>
          <h2>Drop your cooking video here</h2>
          <p>or browse from your device</p>
          <button className="button button-secondary browse-button" onClick={() => fileInputRef.current?.click()} type="button">
            Browse files
          </button>
          <div className="format-hint">
            <Film aria-hidden="true" size={16} />
            MP4, MOV or WebM <span /> Up to {formatFileSize(maxFileSize)}
          </div>
        </div>
      )}
      {fileError && (
        <ErrorMessage className="upload-error" message={fileError} variant="inline" />
      )}
      <div className="privacy-note">
        <span><Check aria-hidden="true" size={14} /></span>
        Your video stays yours. It won’t be uploaded in this frontend preview.
      </div>
      {children}
    </section>
  )
}

export default VideoUpload
