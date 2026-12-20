import { AlertCircle, Check, Circle, LoaderCircle, Sparkles } from 'lucide-react'

function ProcessingProgress({ stages = [], jobStatus = null, jobStages = [], statusMessage }) {
  return (
    <>
      <div aria-live="polite" className={`job-status-banner${jobStatus ? ' job-status-connected' : ''}`}>
        <span className="job-status-dot" />
        {jobStatus ? `Backend job status: ${jobStatus}` : 'Backend job status is not available yet.'}
      </div>
      <ol className="processing-stages">
        {stages.map(({ icon: Icon, title, description }, index) => {
          const stageStatus = jobStages[index]?.status
          const complete = stageStatus === 'complete'
          const active = stageStatus === 'processing'
          const StageIndicator = complete ? Check : active ? LoaderCircle : Circle

          return (
            <li className={`processing-stage${complete ? ' is-complete' : ''}${active ? ' is-active' : ''}`} key={title}>
              <span className="stage-indicator">
                <StageIndicator aria-hidden="true" className={active ? 'spin' : ''} size={19} />
              </span>
              <span className="stage-icon"><Icon aria-hidden="true" size={18} /></span>
              <span className="stage-copy"><strong>{title}</strong><small>{description}</small></span>
              <span className="stage-label">{complete ? 'Done' : active ? 'In progress' : 'Waiting'}</span>
            </li>
          )
        })}
      </ol>
      {!jobStatus && (
        <div className="integration-notice">
          <Sparkles aria-hidden="true" size={18} />
          <p><strong>This frontend is not connected to a processing job yet.</strong> {statusMessage || 'No video has been uploaded, and no AI results are being generated.'}</p>
        </div>
      )}
      {jobStatus === 'failed' && (
        <div className="integration-notice integration-error">
          <AlertCircle aria-hidden="true" size={18} />
          <p><strong>The processing job reported an error.</strong> Check the service status before trying again.</p>
        </div>
      )}
    </>
  )
}

export default ProcessingProgress
