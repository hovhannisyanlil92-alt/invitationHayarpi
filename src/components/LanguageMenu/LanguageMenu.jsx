import { Button, Dropdown } from 'antd'
import { CheckOutlined, DownOutlined, GlobalOutlined } from '@ant-design/icons'
import { useLanguage } from '../../context/language'
import styles from './LanguageMenu.module.css'

const languages = [
  { key: 'en', label: 'English' },
  { key: 'hy', label: 'Հայերեն' },
]

export default function LanguageMenu() {
  const { language, setLanguage } = useLanguage()

  const items = languages.map(({ key, label }) => ({
    key,
    label: (
      <span className={styles.option}>
        <span>{label}</span>
        {language === key && <CheckOutlined className={styles.check} />}
      </span>
    ),
  }))

  return (
    <div className={styles.wrapper}>
      <Dropdown
        menu={{
          items,
          onClick: ({ key }) => setLanguage(key),
        }}
        trigger={['click']}
        placement="bottomRight"
      >
        <Button
          type="text"
          icon={<GlobalOutlined />}
          className={styles.trigger}
          aria-label="Change language"
        >
          <span className={styles.label}>
            {languages.find(({ key }) => key === language)?.label}
          </span>
          <DownOutlined className={styles.chevron} />
        </Button>
      </Dropdown>
    </div>
  )
}
