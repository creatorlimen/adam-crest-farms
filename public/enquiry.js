(function (root) {
  'use strict';
  const products = ['Ostriches', 'Sheep', 'Goats', 'Crops'];
  const topics = new Map([
    ['Agricultural research', 'I would like to discuss an agricultural research question with your team.'],
    ['Partnerships', 'I would like to discuss a possible partnership with Adam Crest Farms.'],
    ['Commercial supply', 'I would like to ask about commercial supply and request a quote.']
  ]);
  function formatEnquiry({ product = 'General enquiry', location = '', details = '' } = {}) {
    const introduction = products.includes(product)
      ? `I am interested in your ${product.toLowerCase()}.`
      : topics.get(product) || 'I would like to make an enquiry about the farm.';
    const lines = ['Hello Adam Crest Farms,', '', introduction];
    if (location.trim()) lines.push(`My location: ${location.trim()}.`);
    if (details.trim()) lines.push('', details.trim());
    if (product === 'Agricultural research' || product === 'Partnerships') {
      lines.push('', 'Who would be the best person to speak with? Thank you.');
    } else {
      lines.push('', 'Please let me know the current options, availability and next steps. Thank you.');
    }
    return lines.join('\n');
  }
  const api = Object.freeze({ formatEnquiry });
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.FarmEnquiry = api;
})(typeof window !== 'undefined' ? window : globalThis);
