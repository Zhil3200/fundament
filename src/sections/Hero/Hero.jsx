import './Hero.scss'
import Button from "@/components/Button";

const features = ['Сроки заливки от 5 до 14 дней', 'Цена от 100 бел.руб./п.м.', 'Бесплатный замер в Дзержинске', 'Полный цикл работ с гарантией 5 лет']
export default () => {
  return (
    <section className="hero container" aria-labelledby="hero-title">
      <div className="hero__inner">
        <div className="hero__info">
          <h1 className="hero__title" id="hero-title">Заливка фундамента в Дзержинске и районе «под ключ»</h1>
          <p className="hero__subtitle">Для дома, забора, гаража, бани или любой другой постройки. От замера до сдачи работы. Имеем собственную опалубку и грузовой транспорт.</p>
          <div className="hero__actions">
            <Button>Рассчитать стоимость фундамента</Button>
            <Button>Смотреть выполненные работы</Button>
          </div>
        </div>
        <figure className="hero__image">

        </figure>
      </div>
      <div className="hero__features">
        {features.map((feature, index) => (
          <div className="hero__feature" key={index}>
            {feature}
          </div>
        ))}
      </div>
    </section>
  )
}
