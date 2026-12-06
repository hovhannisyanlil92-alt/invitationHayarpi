import { useState } from 'react'
import { Button, Form, Input, InputNumber, Radio, message } from 'antd'
import Reveal, { RevealWords } from '../../components/Reveal'
import { useLanguage } from '../../context/language'
import { sendRsvp } from './rsvpService'
import styles from './RsvpSection.module.css'

export default function RsvpSection() {
  const { text } = useLanguage()
  const rsvp = text.rsvp
  const [form] = Form.useForm()
  const [submitting, setSubmitting] = useState(false)
  const attending = Form.useWatch('attending', form)

  const onFinish = async (values) => {
    setSubmitting(true)
    try {
      await sendRsvp(values)
      message.success(rsvp.successMessage)
      form.resetFields()
    } catch (error) {
      console.error('RSVP submit failed:', error)
      message.error(error?.message || rsvp.errorMessage)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section id="rsvp" className={styles.section}>
      <div className={styles.inner}>
        <RevealWords text={rsvp.title} className={styles.title} />
        <Reveal as="p" delay={100} className={styles.description}>
          {rsvp.description}
        </Reveal>

        <Form
          form={form}
          layout="vertical"
          requiredMark={false}
          initialValues={{ attending: true }}
          onFinish={onFinish}
          className={styles.form}
        >
          <Reveal className={`${styles.field} ${styles.sideField}`} delay={60}>
            <Form.Item
              name="side"
              rules={[{ required: true, message: rsvp.sideRequired }]}
            >
              <Radio.Group className={`${styles.radioGroup} ${styles.sideGroup}`}>
                <Radio value="bride">{rsvp.brideSide}</Radio>
                <Radio value="groom">{rsvp.groomSide}</Radio>
              </Radio.Group>
            </Form.Item>
          </Reveal>

          <Reveal className={styles.field} delay={120}>
            <Form.Item
              name="name"
              rules={[{ required: true, message: rsvp.nameRequired }]}
            >
              <Input
                variant="underlined"
                size="large"
                placeholder={rsvp.nameLabel}
                aria-label={rsvp.nameLabel}
              />
            </Form.Item>
          </Reveal>

          <Reveal className={styles.field} delay={180}>
            <Form.Item name="attending">
              <Radio.Group className={styles.radioGroup}>
                <Radio value={true}>{rsvp.attendingYes}</Radio>
                <Radio value={false}>{rsvp.attendingNo}</Radio>
              </Radio.Group>
            </Form.Item>
          </Reveal>

          {attending && (
            <Reveal className={styles.field} delay={240}>
              <Form.Item name="guests">
                <InputNumber
                  variant="underlined"
                  controls={false}
                  min={0}
                  max={10}
                  size="large"
                  placeholder={rsvp.guestsLabel}
                  aria-label={rsvp.guestsLabel}
                  className={styles.number}
                />
              </Form.Item>
            </Reveal>
          )}

          <Reveal className={styles.field} delay={300}>
            <Form.Item name="note">
              <Input
                variant="underlined"
                size="large"
                placeholder={rsvp.noteLabel}
                aria-label={rsvp.noteLabel}
              />
            </Form.Item>
          </Reveal>

          <Reveal delay={360} className={styles.submitWrap}>
            <Button htmlType="submit" loading={submitting} className={styles.submit}>
              {rsvp.submitLabel}
            </Button>
          </Reveal>
        </Form>
      </div>
    </section>
  )
}
