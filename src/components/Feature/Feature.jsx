import './Feature.scss'
import Icon from '@/components/Icon'
import clsx from 'clsx'

const Feature = (props) => {
  const { feature, className } = props

  return (
    <div className={clsx('feature', className)}>
      <span className="feature__icon">
        <Icon name="check" hasFill />
      </span>
      <div className="feature__info">{feature}</div>
    </div>
  )
}

export default Feature
