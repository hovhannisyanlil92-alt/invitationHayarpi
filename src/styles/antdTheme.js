/**
 * Ant Design-ի թեման ConfigProvider-ի համար (նույն գույները, ինչ CSS փոփոխականները)։
 */
const antdTheme = {
  token: {
    colorPrimary: '#8d2f45',
    colorPrimaryHover: '#a03a53',
    colorPrimaryActive: '#70253a',
    colorText: '#3a2f33',
    colorTextSecondary: '#8b7a80',
    colorBgContainer: '#ffffff',
    colorBorder: '#e6d9dd',
    borderRadius: 10,
    borderRadiusLG: 16,
    fontFamily: "'Noto Sans Armenian', system-ui, -apple-system, sans-serif",
    fontSize: 15,
    controlHeight: 44,
  },
  components: {
    Button: {
      fontWeight: 500,
      primaryShadow: 'none',
      defaultShadow: 'none',
    },
    Input: {
      activeShadow: '0 0 0 3px rgba(141, 47, 69, 0.12)',
    },
    InputNumber: {
      activeShadow: '0 0 0 3px rgba(141, 47, 69, 0.12)',
    },
    Form: {
      labelFontSize: 14,
      labelColor: '#8b7a80',
      verticalLabelPadding: '0 0 6px',
    },
    Radio: {
      buttonSolidCheckedBg: '#8d2f45',
    },
  },
}

export default antdTheme
