import './Soc1als.scss'
import clsx from 'clsx'
import Icon from "@/components/Icon";
import {MESSENGERS} from "@/constants/Сonstants";

const Soc1als = (props) => {
  const { className, isText } = props

  return (
    <div className={clsx(className, 'soc1als')}>
      <ul className="soc1als__list">
        <li className="soc1als__item">
          <a
            className={
              isText ? 'soc1als__link soc1als__link--text' : 'soc1als__link'
            }
            href={MESSENGERS.viberLink}
            title="Написать в вайбер"
            aria-label="Написать в вайбер"
          >
            <Icon name="viber" />
            {isText && 'viber'}
          </a>
        </li>
        <li className="soc1als__item">
          <a
            className={
              isText ? 'soc1als__link soc1als__link--text' : 'soc1als__link'
            }
            href={MESSENGERS.telegramLink}
            title="Написать в телеграм"
            aria-label="Написать в телеграм"
          >
            <Icon name="telegram" />
            {isText && 'telegram'}
          </a>
        </li>
        <li className="soc1als__item">
          <a
            className={
              isText ? 'soc1als__link soc1als__link--text' : 'soc1als__link'
            }
            href={MESSENGERS.whatsappLink}
            title="Написать в вацап"
            aria-label="Написать в вацап"
          >
            <Icon name="whatsapp" />
            {isText && 'whatsapp'}
          </a>
        </li>
      </ul>
    </div>
  )
}

export default Soc1als