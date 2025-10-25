// shipping data
export const shippingMethodData = [
  {
    id: 1,
    image:
      'https://isomorphic-furyroad.s3.amazonaws.com/public/shipping/fedex.webp',
    name: 'FedEx',
    value: 'fedex',
  },
  {
    id: 2,
    image:
      'https://isomorphic-furyroad.s3.amazonaws.com/public/shipping/ups.webp',
    name: 'ups',
    value: 'ups',
  },
  {
    id: 3,
    image:
      'https://isomorphic-furyroad.s3.amazonaws.com/public/shipping/dhl.webp',
    name: 'DHL',
    value: 'dhl',
  },
];

// shipping duration data
export const shippingSpeedData = [
  {
    id: 1,
    speed: 'Normal Shipping',
    title: 'No Rush Shipping',
    description: 'Arrives with in 1-2 days from order date.',
    checked: true,
  },
  {
    id: 2,
    speed: 'Fast',
    title: 'Fast & Quick Shipping',
    description: 'Arrives with in 1 day from order date.',
    checked: false,
  },
];

// payment method data
export const paymentMethodData = [
  // {
  //   id: 1,
  //   image:
  //     'https://isomorphic-furyroad.s3.amazonaws.com/public/payment/paypal.webp',
  //   name: 'PayPal',
  //   value: 'paypal',
  //   description:
  //     'Interest-free payment every 2 weeks. You will be redirected to Paypal after placing order.',
  //   defaultChecked: false,
  // },
  {
    id: 3,
    image:
      'https://isomorphic-furyroad.s3.amazonaws.com/public/payment/master.webp',
    name: 'MasterCard/Visa',
    value: 'mastercard',
    description:
      'We accept Master/Visa Card. Providing safe and secure payment process to our customers',
    defaultChecked: false,
  },
];
