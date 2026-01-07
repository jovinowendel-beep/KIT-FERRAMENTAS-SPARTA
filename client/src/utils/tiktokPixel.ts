export const trackTikTokEvent = (event: string, data?: any) => {
  if (typeof window !== 'undefined' && (window as any).ttq) {
    try {
      (window as any).ttq.track(event, data);
      console.log('TikTok Pixel Event:', event, data);
    } catch (error) {
      console.error('Error tracking TikTok event:', error);
    }
  }
};

export const trackViewContent = (productName: string, price: number) => {
  trackTikTokEvent('ViewContent', {
    content_type: 'product',
    content_name: productName,
    content_id: 'bota-masculina-adventure-couro-legitimo',
    value: price,
    currency: 'BRL'
  });
};

export const trackAddToCart = (productName: string, price: number) => {
  trackTikTokEvent('AddToCart', {
    content_type: 'product',
    content_name: productName,
    content_id: 'bota-masculina-adventure-couro-legitimo',
    value: price,
    currency: 'BRL'
  });
};

export const trackInitiateCheckout = (total: number, couponApplied: boolean) => {
  trackTikTokEvent('InitiateCheckout', {
    content_type: 'product',
    value: total,
    currency: 'BRL',
    contents: [{
      content_id: 'bota-masculina-adventure-couro-legitimo',
      content_name: 'Kit Bota Masculina Adventure em Couro Legítimo e Palmilha Ortopédica',
      price: total
    }],
    coupon: couponApplied ? 'CUPOM10' : undefined
  });
};

export const trackCompletePayment = (total: number, transactionId: string) => {
  trackTikTokEvent('CompletePayment', {
    content_type: 'product',
    value: total,
    currency: 'BRL',
    contents: [{
      content_id: 'bota-masculina-adventure-couro-legitimo',
      content_name: 'Kit Bota Masculina Adventure em Couro Legítimo e Palmilha Ortopédica',
      price: total
    }],
    transaction_id: transactionId
  });
};

export const trackPlaceAnOrder = (total: number, transactionId: string) => {
  trackTikTokEvent('PlaceAnOrder', {
    content_type: 'product',
    value: total,
    currency: 'BRL',
    contents: [{
      content_id: 'bota-masculina-adventure-couro-legitimo',
      content_name: 'Kit Bota Masculina Adventure em Couro Legítimo e Palmilha Ortopédica',
      price: total
    }],
    transaction_id: transactionId
  });
};

export const trackPurchase = (total: number, transactionId: string) => {
  trackTikTokEvent('Purchase', {
    content_type: 'product',
    value: total,
    currency: 'BRL',
    contents: [{
      content_id: 'bota-masculina-adventure-couro-legitimo',
      content_name: 'Kit Bota Masculina Adventure em Couro Legítimo e Palmilha Ortopédica',
      price: total,
      quantity: 1
    }],
    transaction_id: transactionId
  });
};
