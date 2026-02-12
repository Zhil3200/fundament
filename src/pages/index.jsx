import Hero from '@/sections/Hero'
import Button from '@/components/Button'
import Field from '@/components/Field'

export const metadata = {
  title: 'Home',
}

export default () => {
  return (
    <>
      <Hero />

      <div className="container">
        <Field
          label="Phone Number"
          placeholder="+7 (999) 999-99-99"
          inputMode="tel"
          mask="+7 (000) 000-00-00"
          isRequired
        />
      </div>
    </>
  )
}
