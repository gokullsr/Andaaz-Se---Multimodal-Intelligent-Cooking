import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PageIntro from '../components/PageIntro'
import VideoUpload from '../components/VideoUpload'
import formatFileSize from '../utils/formatFileSize'

function UploadPage() {
  const [file, setFile] = useState(null)
  const navigate = useNavigate()

  function continueToProcessing() {
    if (!file) return
    navigate('/processing', {
      state: {
        fileName: file.name,
        fileSize: formatFileSize(file.size),
      },
    })
  }

  return (
    <div className="page-container upload-page">
      <PageIntro
        centered
        description="Start with a cooking video. We’ll make the words and the little things happening in the pan easier to follow."
        eyebrow="Your recipe begins with a video"
        title="Bring a little kitchen inspiration."
      />
      <VideoUpload onFileSelected={setFile}>
        <button className="button upload-submit" disabled={!file} onClick={continueToProcessing} type="button">
          Upload &amp; analyze <span aria-hidden="true">→</span>
        </button>
        <p className="upload-next-note">You’ll see the analysis status on the next screen.</p>
      </VideoUpload>
      <p className="upload-support">Having trouble? Try a shorter video in MP4, MOV or WebM format.</p>
    </div>
  )
}

export default UploadPage
