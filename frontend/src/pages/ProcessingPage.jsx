import { ArrowLeft, Clock3, Eye, Mic2, Sparkles, UploadCloud } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import PageIntro from '../components/PageIntro'
import ProcessingProgress from '../components/ProcessingProgress'

const stages = [
  { icon: UploadCloud, title: 'Video upload', description: 'Waiting for an upload service to be connected.' },
  { icon: Mic2, title: 'Listen to the instructions', description: 'Find the spoken steps, ingredients and timing.' },
  { icon: Eye, title: 'Notice what’s happening', description: 'Connect the words to the changes in the pan.' },
  { icon: Sparkles, title: 'Shape your recipe', description: 'Bring it together in a clear, beginner-friendly guide.' },
]

function ProcessingPage() {
  const { state } = useLocation()
  const fileName = state?.fileName
  const jobStatus = state?.jobStatus
  const jobStages = state?.stages

  return (
    <div className="page-container processing-page">
      <Link className="back-link" to="/upload"><ArrowLeft aria-hidden="true" size={16} /> Back to video</Link>
      <PageIntro
        centered
        description="We’ll bring together what’s being said and what’s happening in the kitchen."
        eyebrow="A little patience, a clearer recipe"
        title="Your recipe journey."
      />

      <section className="processing-card">
        <div className="processing-card-heading">
          <span className="processing-main-icon"><Clock3 aria-hidden="true" size={22} /></span>
          <div>
            <h2>{jobStatus === 'failed' ? 'Processing needs attention' : jobStatus ? 'Processing status' : 'Ready when the kitchen is'}</h2>
            <p>{fileName ? <>Selected video: <strong>{fileName}</strong></> : 'No video is attached to this session.'}</p>
          </div>
        </div>
        <ProcessingProgress
          jobStages={jobStages}
          jobStatus={jobStatus}
          stages={stages}
          statusMessage={fileName
            ? 'Your selected video has not been uploaded, and no AI results are being generated. Backend integration will be added in a later phase.'
            : 'No video has been uploaded, and no AI results are being generated.'}
        />
        <Link className="text-link processing-back" to="/upload">Choose another video <ArrowLeft aria-hidden="true" size={15} /></Link>
      </section>
    </div>
  )
}

export default ProcessingPage
