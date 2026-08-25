export const MESSAGE_TYPES = [
  { id: 'friendly_reminder', label: '😊 Friendly Reminder', emoji: '😊' },
  { id: 'reorder_offer', label: '🔥 Reorder + Offer', emoji: '🔥' },
  { id: 'urgent_refill', label: '⚡ Urgent Refill', emoji: '⚡' },
  { id: 'expired_winback', label: '🙏 Win-Back (Expired)', emoji: '🙏' },
  { id: 'loyalty_thanks', label: '⭐ Loyalty Thank You', emoji: '⭐' },
];

export const generateMessage = (customer, type, daysRemaining) => {
  const { name, supplementName, supplementType } = customer;
  const shopLink = 'https://www.bhagatnutrition.in';
  const shopPhone = '+91-9289377069';

  const isExpired = daysRemaining <= 0;
  const dayWord = Math.abs(daysRemaining) === 1 ? 'day' : 'days';

  const messages = {
    friendly_reminder: isExpired
      ? `Hey ${name}! 👋\n\nYour *${supplementName}* (${supplementType}) has run out ${Math.abs(daysRemaining)} ${dayWord} ago.\n\nDon't let your gains slip! 💪 Time to restock and keep the momentum going.\n\n🛒 Order now: ${shopLink}\n\n– *Bhagat Nutrition* 🏋️`
      : `Hey ${name}! 👋\n\nJust a friendly reminder — your *${supplementName}* (${supplementType}) will run out in *${daysRemaining} ${dayWord}*.\n\nDon't break your streak! Stock up now and keep crushing your goals. 💪\n\n🛒 Order now: ${shopLink}\n\n– *Bhagat Nutrition* 🏋️`,

    reorder_offer: isExpired
      ? `Hi ${name}! 🔥\n\nYour *${supplementName}* is finished! Don't let your progress stall.\n\n✨ *Special Reorder Offer* — Visit us today or order online and mention this message for an exclusive deal!\n\n🛒 ${shopLink}\n📞 ${shopPhone}\n\n– *Bhagat Nutrition* | 100% Authentic Supplements`
      : `Hi ${name}! 🔥\n\nOnly *${daysRemaining} ${dayWord} left* on your *${supplementName}*!\n\n✨ *Pre-order now* and get the best deals before your stock runs out. We have fresh stock available!\n\n🛒 ${shopLink}\n📞 ${shopPhone}\n\n– *Bhagat Nutrition* | 100% Authentic Supplements`,

    urgent_refill: `⚡ *Urgent: Time to Refill!* ⚡\n\nHi ${name},\n\n${
      isExpired
        ? `Your *${supplementName}* ran out *${Math.abs(daysRemaining)} ${dayWord} ago*. Every missed serving = missed gains! ❌`
        : `Only *${daysRemaining} ${dayWord}* left on your *${supplementName}*. Don't miss a single serving! ❌`
    }\n\nWe have *fresh stock ready* for immediate dispatch. Same-day delivery available! 🚀\n\n📲 Order now: ${shopLink}\n\n– *Bhagat Nutrition* 💪`,

    expired_winback: `🙏 Hi ${name},\n\nWe miss you at *Bhagat Nutrition*!\n\nYour *${supplementName}* finished ${Math.abs(daysRemaining)} ${dayWord} ago. We hope your fitness journey is going strong! 💪\n\nCome back and let us help you reach your next goal. Our team is here to guide you with the perfect stack.\n\n🎁 *Special returning customer offer* — just mention your name!\n\n🛒 ${shopLink}\n\n– With love, *Bhagat Nutrition Team* 🌟`,

    loyalty_thanks: `⭐ Hi ${name}!\n\nThank you for being a valued customer of *Bhagat Nutrition*! Your trust means everything to us. 🙏\n\n${
      isExpired
        ? `Your *${supplementName}* has finished — it's the perfect time to explore your next supplement and keep progressing!`
        : `Your *${supplementName}* will finish in *${daysRemaining} ${dayWord}* — perfect time to plan your next order!`
    }\n\n🏆 As a loyal customer, you get *priority service & best prices* guaranteed!\n\n🛒 ${shopLink}\n\n– *Bhagat Nutrition* | Your Fitness Partner 💪`,
  };

  return messages[type] || messages.friendly_reminder;
};

export const sendViaWhatsApp = (phone, message) => {
  const cleanPhone = phone.replace(/\D/g, '');
  const fullPhone = cleanPhone.startsWith('91') ? cleanPhone : `91${cleanPhone}`;
  const encoded = encodeURIComponent(message);
  const url = `https://wa.me/${fullPhone}?text=${encoded}`;
  window.open(url, '_blank', 'noopener,noreferrer');
};
