import './Hero.scss'
import Button from "@/components/Button";
import Feature from '@/components/Feature'
import { Image } from 'minista'

const features = ['Сроки заливки от 5 до 14 дней', 'Цена от 100 бел.руб./п.м.', 'Бесплатный замер в Дзержинске', 'Полный цикл работ с гарантией 5 лет']
export default () => {
  return (
    <section className="container" aria-labelledby="hero-title">
      <div className="hero">
        <div className="hero__inner">
          <div className="hero__info">
            <h1 className="hero__title" id="hero-title">Заливка фундамента в Дзержинске «под ключ»</h1>
            <p className="hero__subtitle">Для дома, забора, гаража, бани или любой другой постройки. От замера до сдачи работы. Имеем собственную опалубку и грузовой транспорт.</p>
            <div className="hero__actions">
              <Button href="#">Рассчитать стоимость фундамента</Button>
              <Button href="#" mode="transparent">Смотреть выполненные работы</Button>
            </div>
          </div>
          <figure className="hero__image">
            <Image src="/src/assets/images/hero_img.png" />
          </figure>
        </div>
        <div className="hero__features">
          {features.map((feature, index) => (
            <Feature className="hero__feature" feature={feature} key={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
