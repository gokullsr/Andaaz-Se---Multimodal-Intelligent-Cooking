import { FileVideo2, X } from 'lucide-react'
import formatFileSize from '../utils/formatFileSize'

function VideoPreview({ file, previewUrl, onRemove, onReplace }) {
  return (
    <div className="selected-video">
      <div className="selected-video-header">
        <div className="selected-file-name">
          <span className="file-icon"><FileVideo2 aria-hidden="true" size={19} /></span>
          <div>
            <strong>{file.name}</strong>
            <span>{formatFileSize(file.size)}</span>
          </div>
        </div>
        <button aria-label="Remove selected video" className="icon-button" onClick={onRemove} type="button">
          <X aria-hidden="true" size={19} />
        </button>
      </div>
      {previewUrl && (
        <video className="video-preview" controls src={previewUrl}>
          Your browser does not support video previews.
        </video>
      )}
      <button className="replace-file" onClick={onReplace} type="button">
        Choose a different video
      </button>
    </div>
  )
}

export default VideoPreview
