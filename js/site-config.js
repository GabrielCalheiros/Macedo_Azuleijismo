/**
 * Macedo Acabamentos — Configuração Centralizada do Site
 *
 * Mantém dados institucionais e canais de contato em um único ponto.
 * Campos definidos como `null` indicam informações pendentes de confirmação
 * pelo cliente — a interface trata esses estados de forma honesta, sem exibir
 * links quebrados ou números fictícios.
 */
window.MACEDO_CONFIG = Object.freeze({
  companyName: 'Macedo Acabamentos',
  city: 'Maringá',
  state: 'PR',
  regionDisplay: 'Maringá — PR',
  country: 'BR',

  whatsappNumber: '554499716426',
  phoneDisplay: '+55 (44) 9971-6426',
  email: null,

  // Perfis sociais verificados (preencher URLs completas quando disponíveis)
  social: {
    instagram: null,
    facebook: null,
    linkedin: null,
  },
});
