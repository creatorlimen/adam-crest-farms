export const whatsappNumber = '+234 910 076 4023';
export const whatsappUrl = 'https://wa.me/' + whatsappNumber.replace(/\D/g, '');

export function whatsappLink(message) {
  return whatsappUrl + '?text=' + encodeURIComponent(message);
}

export function productEnquiryUrl(product) {
  const subject = product.slug === 'ostriches' ? 'ostrich eggs or chicks' : product.name.toLowerCase();
  return whatsappLink(`Hello Adam Crest Farms, could you please confirm prices and availability for your ${subject}?`);
}
