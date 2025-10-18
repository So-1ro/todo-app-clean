import PropTypes from 'prop-types'
import { CheckIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline'

const TONES = {
  success: {
    icon: CheckIcon,
    style: 'bg-emerald-500/90 text-white',
  },
  warning: {
    icon: ExclamationTriangleIcon,
    style: 'bg-amber-500/90 text-white',
  },
}

export default function StatusToast({ message, tone = 'success' }) {
  const Icon = TONES[tone]?.icon ?? CheckIcon
  const style = TONES[tone]?.style ?? TONES.success.style

  return (
    <div
      role="status"
      className={`pointer-events-none fixed bottom-6 right-6 z-50 flex max-w-xs items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium shadow-xl shadow-slate-900/20 backdrop-blur ${style}`}
    >
      <Icon className="h-5 w-5" />
      <span>{message}</span>
    </div>
  )
}

StatusToast.propTypes = {
  message: PropTypes.string.isRequired,
  tone: PropTypes.oneOf(['success', 'warning']),
}
