
 export interface MenuFetch {
  _id:number;
  category:string;
  name:string;
  price:number;
  image:string;
  description:string;
 }

// coffee details
export interface MenuItem{
  id:number;
  category:string;
  name:string;
  price:number;
  image:string;
  description:string;
}

export interface CartItem extends MenuFetch {
  quantity:number;
}

export const Coffee = [
  {
    id: 1,
    category:"coffee",
    name: "Cappuccino",
    price: 12000,
    image: "https://th.bing.com/th/id/OIP.J4o65Qht_Qi0DjR3q4RLsQHaEJ?w=333&h=187&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    description: "Espresso with steamed milk foam"
  },
  {
    id: 2,
    category:"coffee",
    name: "Latte",
    price: 10000,
    image: "https://th.bing.com/th/id/OIP.UyWdgy2PeY26CFIMrAFaXgHaE7?w=274&h=182&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    description: "Smooth espresso with chilled milk"
  },
  {
    id: 3,
    category:"coffee",
    name: " Macchiato",
    price: 15000,
    image: "https://th.bing.com/th/id/OIP.rIaZALLkMkVPLLWrMrS0MgHaHa?w=208&h=208&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    description: "Vanilla milk and caramel drizzle"
  },
  {
    id: 4,
    category:"coffee",
    name: "Americano",
    price: 13000,
    image: "https://www.bing.com/th/id/OIP.-9kaZm1mWsTfrDM8B_0RIAHaFy?w=193&h=151&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=3.1&rm=2",
    description: "Espresso mixed with hot water for a smooth,rich"
  },{
    id: 5,
    category:"coffee",
    name: "Espresso",
    price: 11000,
    image: "https://www.bing.com/th/id/OIP.Wi3VPYmAgLWtbLKhSasRfAHaE8?w=193&h=135&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=3.1&rm=2",
    description: "Strong coffee shot made from finely ground coffee beans"
  },{
    id: 6,
    category:"coffee",
    name: "Mocha",
    price: 17000,
    image: "https://www.bing.com/th/id/OIP.LhMHJPs9234g1kBOo8Cx2QHaEO?w=193&h=135&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=3.1&rm=2",
    description: "Chocolate-flavored latte with espresso and milk"
  },{
    id: 7,
    category:"coffee",
    name: "Macchiato",
    price: 16000,
    image: "https://www.bing.com/th/id/OIP.LlXkNk9LsT5XrrwZ1ESeVQHaEJ?w=193&h=135&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=3.1&rm=2",
    description: "Espresso topped with a small amount of milk"
  },{
    id: 8,
    category:"coffee",
    name: "Flat white",
    price: 15000,
    image: "https://th.bing.com/th/id/OIP.TsApSdVEFmdwy2LXkUTmzwHaHa?w=199&h=199&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    description: "Espresso with silky steamed milk and less foam"
  },{
    id: 9,
    category:"coffee",
    name: "Affogato",
    price: 18000,
    image: "https://www.bing.com/th/id/OIP.HvW7uw_BINbkmTdSGCQqDwHaE8?w=193&h=135&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=3.1&rm=2",
    description: "A scoop of vanilla ice cream topped with hot espresso"
  },{
    id: 10,
    category:"coffee",
    name: "Hazelnut Latte",
    price: 13000,
    image: "https://www.bing.com/th/id/OIP._d18gCBS611LsOMqKSDA9AHaHa?w=193&h=193&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=3.1&rm=2",
    description: "Espresso and milk combined with hazelnut syrup"
  },{
    id: 11,
    category:"coffee",
    name: "Lrish Coffee",
    price: 19000,
    image: "https://www.bing.com/th/id/OIP.PU2WlqkCYfMV87uZstiiFQHaEJ?w=193&h=135&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=3.1&rm=2",
    description: "Coffee blended with cream and sweet flavors"
  }
];

// ice coffee
export const IceCoffee= [
  {
    id: 101,
    category:"IceCoffee",
    name: "Iced Americano",
    price: 12000,
    image: "https://th.bing.com/th/id/OIP.Td6QlUQ5NTbigDQDob0DpQHaJQ?w=186&h=233&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    description: "Chilled espresso with cold water and ice"
  },
  {
    id: 102,
    category:"IceCoffee",
    name: "Ice Latte",
    price: 10000,
    image: "https://www.bing.com/th/id/OIP.Gm_aIOZwO8-doGZtKc0FCgHaLH?w=193&h=290&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=3.1&rm=2",
    description: "Espresso and milk served over ice"
  },
  {
    id: 103,
    category:"IceCoffee",
    name: "Ice Mocha",
    price: 12000,
    image: "data:image/webp;base64,UklGRuwiAABXRUJQVlA4IOAiAADQnACdASoJAY0BPp1Gnkwloy0tJFa62aATiWVuvTMIYqKe3kC0X677sVaYDm8jeXulBuu8XzA+TfI19PyO7J9BZ9L1D/3r0i+ltzmu7CeuLHOvDvz9fG5tpxf2wzq9qvARff8mO/R/xvEz/4vSD7Gf9H3AP1Q9Mf+Z5Jf0z/newV/OP7T/z/9H+YH1J/4X7Zelf6f/9v+k+A/+g/4b0w/YV+13/t91T9if/aUjv0c/8JMuBINaWhaLdV10RRR6qXOQGtYaZhEIduh9BMhKZ8nDd3RGNLcWj0lTLZBZovq3slV5xPiXgCMEuKjRAaTM1Ri9wwy6REYmsZoVzxt9CBXeBeajMpz3Gx0Z96Fzt72u7BETsS2zp3lCkzsLtIeCoXuWoSujHdsX7x2E7m8QTkjy/1/30bKHn5GrfpW0Z6rwkELJXiKCqk/oB73VhV2RZPShV4i/jrjgQt4hZAMYxxTkCboArPa5uGzDfOTkZOuAQiJPDwbzD0HJJC1nm8Oez2oC0sHpeemyctbk+Rz2O98oEL48kTfj2UgyhHJFOk6BQc5PtxawB22l1PPG/meUmRCmxaqQ45te2hUoqX0vgXOGM8hgw8ELq/eMBiapc/w/ecJbPSdbjIA36nV3NtnRn3X9L02Slc2ef4jjBsiqqvGvmY2IYHwTEEcbwzTMOJx1qwU0OUwvMrF3vNoMO07e66lE9zVPJLj773K+Dppf4SW2TxUXvgIIzwL3GmyipH93KdVRLuyhgzdCd7BL2M4p0s1vnnNroV3kUPYsgkQMJUZKfcY7rS5SXG0NevcJ9oewYEJt8imldBhY2qxCeRiUSRy6qTy6xSZiowdVkTfvWhu/FbHWfkCrQA1TIyQ0YSV1fcTlpnnlqApoLe5Wv7eTqjSL/LV/gigcyz0+fnZBRQsPFZ0l525Xtr7Bb9NkqLp1BGzuyBel1HVeNSvHZY3Zp6h/bYVrOtF3JnJnMXIJEREeP+ubOGfqxg1mHBb87SEiklaSbvqtyObV1RyvH5LlenlPkceDh5yG4bhYYuxxwkqtcWHLUIZH4F6R4bbPyfLM04THF5hhAU23Bik7vnMgbuiqMUQpZoiTCrQB9RsPhilacBBgaO29Zme6xvLa+DrXtTCHOVitv9wVEF30f1AXcND/pGzGvOLga+q3DvzbmYq0goTJXoL4rcwgGcg3pR0wkIuNarnvC/E2f0DlxmcNmJlB5hsRs9Vg8vlQhxZ44tCHcfO8EKDgHyCYhJae8HfRq2Z3MrebWjXtbDCCWI+Wwkhdr6O9xJY75UCsjtpGgecihnO1XRrWWAKuUi0WwwtyqveoiCEHu02kzz2qS/hakOab407zZ4boZv04GCud6ozgL3WkTm0cxNPXWTivCBTZ1zqmNmq0mol6Z/qd17aAU8PDDuefKwe/nyT4kU/+Q2O2F3cmyoZ4KSW3ssO//wT5NjgVgnGJMs8/A/cGDAw7iOVve0VGOgFfxMw5PkX3jimJICy2hKNn3Vb+kfYtiSttuzvQW+dd2EE2QEsIrIXOXytjqbmdLtJzBykZVkPfrn/UbPoVwu2gmMPmZyaKgvRRi/Lh3ruBheSH6qURLunwgujcyxcWn1THno97uoT/AjiR2gV9A543VmhvV1gbcd7nTDDykgRGXVb0kxyflYTzse+OAKv1mMhFwAhJf8j6t8AA/u9TSkOf37ylnwPfjDNWo1377u65youtA9Me6rjLqpgYtUUmaWrfdiSlw3odX3/TxWn/wsk7bnUAYxdOlU+/FkWngZW3K9hiP2yNNFdp8qnkO1lFAbJkSio4gwYE9mKIxcN/QZTtuvnI1Al1ldB6yLnPv4sB+Vq3QZL0N7Y/4Cmz6fJj401xxjuwvup+6jBE88AMNSewzJtthJe21n9v/46kAE/HpOSt328fnPUmtk2oR5I3krC9R/NGlphSg3Ghx0UO7pUKg7uF5ztz45FnumqM8cXbrJuLBc/4iJ2TYJRaY+Owxgznn/kFu2NjecJ+9d+9+8g1QU7lmBfQFDLFRkZ0FlBtvrn9U+3pdtoMZ7SR8gRIBu//FVgLuYcSOY6+0p30lKL2FZTHVBU3WI5gjlEGspR5AbA2DcWy1eG29aHVJUBm4/wos0dcFcYWkKmXMkktTomeLRgONNZ5bYQTMv5DToQpVRfpdYx77aVHUs021ktfSv5gpOmvYkYEJ+aKvAfuOmtyDyHpzfoY6VU3jmCNcqc5KNMiM52yqQY2+PDhtH6ptCD0tK2bw42QGIlDammalwNnLHvyOIpjsM/lBof3LSboC2yBHPbFO2Rnd0q9fbYNQXGEh2JW7P6obdYNnyRtgqaldVTjABvDNS9E/8hm7Dpt7sBxEqYnIB+ZVhjjXC0rNo8X/XlZGcKY5CRLezXy9dhwUMY4aiWgQ2HxU+3g70NE0+6KwwzX9tdwRecE2MWm4QIpznz6nLS3On8rInlTq0a4iLKcpQ57Z30bV55FHfTSmU7w25rp7UsJKctair7jXjFLSagBwE7fMvs2fur5agq+S2gSZLwaTT/fKfEtJ86b+Th1VdBhYtvkyJoSzD+WguvZrVn9F7Myas6bHd6wyxVCTxLU24buFZnC1Jjf6RohIs1fJk03pKKs03gY55yMalVap2r/G6PsI7lqXj88NpH6gK+bnbVFzDMxqMAhVvuKC7knwpKUYoWgTayzVlnvYtUldMQMI0w7pyi1hkdQ7kiSR65yQF8Kbp1dUk+jXbr4p3tewMujMEQH/1FzMWh+rNmnjHZgO0SJsjWS3US663OXqP3nl6pugot+hVKYngwoDAUxN10Sv9/9rX7HJPx0erW29wwKbmd9mRzg4Tuld29MAwsDQ49yplHaurSwlNs8gSWQXEKToOvawAYiyena5OKGDrnyBRhtnczJgezrjp9agXIHeKKdVyLd+UU+NObdyF4YJF1pUXSCeR0yTe9sVNCO3DHik8sxMn8dsg4oJNczif8RJksOXXndzfa7bcUwntoUGjkcVp4+JvuTepXjhkoudgxaOClkvRUuPVY4SdVwSdI2qguHWkq9ntvoBb4vMDHvhdLWbQdT3RPzGcuXhoEQSPyUm0gehtfMwdp6lTrWWe9KYAi1rXILLtQRBVEDFxY1JTOopDFabmik3V5EdOVraLPS1A/GDC8TdDkM/n0MGXQur1i1Jjo4m07Xf1RU/d++pB4NE8N+gnhYkVQI7Qkxs3SzpJV534IIu6NlRtn3I+2IhcWdtxovdiB4vxN4bKv+n8TmGpIugMqru++kSwocSrg+C+hPYRR4Atthc8GJzrJ1XLFX9Z6Fkr6OdDcR7Ljk0NXio/2nqCegnEAEizI9L4ZnSjalkfCOKGnHUeqR9ytTVm7KvgKwjzVr06I1Vv9W7nkrCNDC/vJJJcuEURgMhfIl3VLd6TCTHZEhffw3poHup6VPiY8m4VD4BTfcNdVH1nkdIgA2fyU2emoYxApzrfas0A60+1eeon0XXbzV6IOtT+4YS2Ptxu8wG3aQxAHQXQ/PUKoycE+lYXEzoB1sXt7vlR1UZRzGmvl2Ay65NJ2nVbUSTId0na0ZYqt4+1kwN4gVP/kGktmrE9/E6sOIJP0nZmsUIxoNkmfKMX1aRwGnJkNKYeKiDO9hiPiAHHJ2/zcz/etQk8KMd0/jthG/8otbylgCpM9svJNiyWOde6EwfaDYNhlF7rPQHxwGYlhx0idEMFpIZkKxWziDZL81MuhDngv5Sg+D6IEzF2QiDR1N0VJz09KRxg30MlPECz2YM4iyzyaSk34axg1NTaf/9xB2B6gW+hT07pY0ZfX+70qZvYCsJU8eaq/yfvfpVAXhR4IKo98MdffPzK+IiG+K4qiRf0yEnddzrVkuC+BS+X7vwqNwn84RJF5dNhFzWjzAxQ1KOv4PaZ++OJKhtOeIeDSJ5xpTxzWmcPEhVvBmHdvDZ9Nxkm9Rne9gxkx5SevKzKDRPq/xbTcVl/UBsIkGr65FOXgZ6SA8oV+XsCtm0KzL462WidbzI/WEiXb+OHLYhGxpjROFt335Le5h4wlsqi71q88ol6I77awo4cWbwkozKwzGB2/+j8ADiujowgl7bgE6C7VUIH0NQI1y3p31KPS4FhhxNgAryckaWNqbMYGV7p4UvRq7RlsE2BmddQH5rtYc1d6V/ZeqF8dlJacTOMvfQwbG3oOC2dXRSOHe2Cu7xQ8J87x5TjsS32cUOqdw1fsUs2lc+1FqSvL8mDUYth9eeN/D/my3E/Zx+QVeAsIVL7FMwfMApQxjG0eODycbptTwKJjsnVLShdvwdq3wg27n8bzMnbjgscdz/Q6yr+z9LhnGroNU7k2N01VbW+d/V3WoLNPtHnwTp7D+bzbfnbabKDJr5xtjGtCEKeg3qbOKxusb1+bcgaePkdPDyV41lPFhE2ME+qu0AogEGhUWh8e2MDIsVW7JdGhLHChHFaEEybQ2KdzV3YCOArvi0d8GytxbWrEzlpG/r+hu8aXOx0cDmYNEjHUQK2dry9Hph9BCpoc3Npojf8lwJgAT4sZgpZO04jYxx6jc8q8mtFOTzCKXkyJq8OVi6bu6fy8LyhgZsmigDEVhO57HMkdCbCyjB98Z5nlzTNbR3tk15kBntzgRBauP6plGcT675vo4cPZWsnu1d5sV3meL/HVBHG63RUAm02hU26CUjXx1psMRKzDPKg/fQB5uyfQNtD8YuBSW7WMW2JZ2P7izTRNr3RjknvSnUH9EfftWaMnRduAUU7iJwfmpA/Rr38vletMrFN4kGMzYu5Jqq8yL28IWPLslhd/ld/oFVUZd6fx5jmLQyVl8ou6LNiuz0iha3nuCaM17g3HnfPozJW28bZijB5RlANhoA+1/yMouguuP5VFHaccE/gtdkcbjdi63hdQEBMrePquvwYfJP4K+1I6JuXjnOCtV/MmCQIt1MCnjR1rRFJx6rZpksWsx4MOi1mSavj12mGISAwO/6oqlKnHFZbV44UqeIWqj098W1wiF3ZVYlJk5BTELRboEBR5YfHc99lpqwgPLfyNMVZ2EPtjCtk37yw3cppTMC6LIGVTz7YjUEMzBP2YDnpP1tzgbQQGkdWt+d37cv//TzuIoTHoMYMeNn2oPKJSIRujWfrv1McHbPwQLb/tCGw60yXbGj6TRMkt6YxtFG9OXaySqcXhPa3qBJer9Hbfn6Tej77CqQvHbnEClfTXeyid5Q791rVRRuxmLGFG0rJ0X1+Y96+6xIGBbfxOHpPT6a2JURF6jCzkq0d/6IfpTP+AxyUzs+tuxy/BG0PUKb1SZwHKHqoZ2L91Ow8WPjk0blS7yub1tImLkdx0HdIlCaqyJy76tWAB+ZZYw0lQoyBf+siPD6Tg1RsYn8Sz7shK7Tikx8VS74runk84KLoNEuB7YTVJo3I6dPMRJn+zf/C6x+3kgfOQNWkHMii081wj/oYh+jz1/Ihn72HsCuju7fIe0F0HiCgsg/s1ZCivrGoeNhs9q0yc2iw/D07qNtbz5eRc6fO5dLNsw+aJwtzp0HXAoBwbfYqxInxO4zGQri9viiv+3oFinnpNR6X5gANjahPlEW9p1yKZMeO21nRo0aZdWI+pQbH9AicHihWFY5bBZ7yIO/nMDVtTl6CYkzNoNe2C445uRplJC8st6bTZ61esxtASkDJQZqEl/Je79TovekvQx6YomMqC15LX6dK6k/5KsAGLs9YqDoD9c0tIog74HU4cShFmlXTVg39AUXZh7uGRlyEoEtH3QK86lj/5W5t5sccoK9eo+151ePtIs52S/551xuKYhRHZXoY2M+XZhPJXnyUfYdVfoNzQNlpANhULpUVX4xeUjZVljiBcHISx6WHUqvkJTF2NcUlRy9n6LzWMBLRayvq9xZYlcFzRGGK/ynIw4AgpFCeFenLivRYVGQTfp73mMXeNysYnOPcKnVOsg3y6hKKXgrUAXtXjIt3igyNXcGjkOY0nJd06YfQcTHj0ja7KjsdRo3t5Vil/thycxTwzVCLxztEzgepKD5bAHxupEBeIjiLddYis7hVrPXO2M/B0HVZ7iin1DuP5pRFBpplxlM4XBsKIefSNvoCHWotyW1K82SbbgNlzCJ3YHcH2w3OIDN07Odk+HRlvqJhQeudknNCgAjNEHyGtAWcDF7poY7BccXemMjZmq84NVOeIPYYRQnaDRSoh1MVCmxT07DK3QRG2gGMYR3PCsM1Nn/uhnSh71HoAc4ZgGkDEfEJxx7iyIA8bDDukdKcqVl/rRHZ8YZSz2KGMCV7clUhTlC6Tytoy56i8ZVvWh6b1mzEDYwpszKblyIwAxiccqWlMnSGbyLx2Y0gbSksHHaJ3HhVjFVkrPhL47oJpTGI5Bfrk6WqbNKGLVA9C+ykjSe+pA5Rz0NDgeiU0XIa9b7OseX8NKS67kL85NVPAP0VpfImzFxSxiFlumAFOD22uHAO/Vvxf1R0JJymGm8Mg0pDCASO0lGdKjGytQy11rNna9YJj2SypAEb5XbJHvW5FatlaQVTtgoDuodujENdWBLogJOWsh/DDUfqVnOi0ouzBptAkXzY+Oku0ng6WXd+bNw6vhYRhNxdGxRb46UCFdJ/ltMH32T7UV2Gbkfe1xs4fJ3JicY4tGWutvmLoAKFtmgz/UwPNlKPXTFsk7Sssl2yxVxQkeYKmjtouNJ938F2lpJq1hvA0MHmvgdkyd0rneNnRNMZwmCjs8GIxWlee9RxpX4ucspN+hQpv71XuE8Sle7MbCMv6h75gIf+0GQNWBZBkS6ChUEX60KAXarHz1/Wc1qnmF8TOps3CKO2bAvana/pxi3Mn7vMRt2JIY7vLCKA3GbfqQkgfb1au0Be0SGFDjhsZUUiHlDdn0Wm4Mu20jBRWyiFcYO280YGu+VBGBVw3E/D+J80ILpbCqr/dXBt9x0EXtvnkM8loaTOd7A1lPpK+plsuWhovSZb0HN3JHURTYhVGP/mq6eMslYH/fwYEttTYXT+poJ1lAbAPKblPhlER4B+IOXNhFvOvxzIEFe7Fr17/WsvsaPQmmo9BqYqCcdAQMUtoNK+60BXUk39+f+SPPL4nH6r+ztNbTd2tvkeZFruRwBviltqDnnkIXPpG83V1azLnQZGeOJb0eE1xLi8PhvDfkYrjoChKe/YrbwzUwvS1ExNxUklhCsiSucg1QqtUCFq7jIBpaxL8KudWdtXKDgZlzJEX9MsFqLmZC2qAt7LcP6UY42qyiP030axtxE4LrxrVK83Xbb+plmpCHnfqrH/bHtvcaamVA+jeS2SkcV1YX1wohI0swNlgA90sJexISAebNgcVzmPhMK0UqteI/4PMuE5295PO0EB8iroxdicKlso811JxwStn9rXr2KtbuWGriQXfHZS2PSu+LHF6/IHNMfsdzoMgiR7ZykXKGpXilHRgzJ3RVD90OTQPxKxtP4hOqxMcjv/3vxp077dwUfyWaq40b8VEsoqY5QHaL+eSdZHjnaB3Rz6M7FfIp/sAYTN/03onbgfjuEqooJoe8uPxUKVs0bSZrQ9tMUU2Nfg7LY0sPE3Cku0uwwqLQF3asZ0q5WsNWhxc2kxvfrmDNztOuOvW/GQeL+9SJUEi0u9j+byH9LxG+HjOydYIDZSdhJ68RFmYygtS8Go33c3j68YSytVvJZTh1/kkM6B5vEGvxCwBpIBIMkR8RVGxfgQ9JBu0AUqZB0JJ1wXYNhaStbaqVkBIn8hVcZVSnX9RQHN3BbWjvBK40IZYHBYSbpeC1hFlWHnEcjEDaZSPq0k5ySzgYnImTR3BmRJF/nyxkDT2TINzZc0HAh437IySq8JzqF1a17/FJDLpDJt+M/zHLdsladnIF0PsEYQpezrHcK94wzlJqwCg2MprNf2rvFO4I5KolXfDcyogL2AkYz44BoH9NvGV07g1UGJI65RwB81WQy2rz5QLKrwxiTi1S5xNNxCBc5+WEKbH3x0WwzQ3ET4G+ikL0/kA9IPnG5Ieqe/brZx/+prj2GebQIVKRp5kaqbzQBPUt22PrTQmGG22Ky1LHyR+ouHJfahbmuLP6nl3UCUbJQcAX4BGNiuo5hKQHPp+hTpKMCEcCUJOPisX0JO9OmanC5uI2iGzdkbIKYEWcHvCK6K30Q5585pqwpxr78S8xgS6jmNXe9Ln+HjhDifM2TL+q4ymCSnajxe0PX5FGeHo4eci7SyfBHBucIk/HnixooKghdFTkHU5QJAFjhlVcUSsqiVa1we1tQpf2iMZDYfcXXaOz7JL0Zf0W8m4dAaBU4cNPpWu6EnPxcSgYCoFA5sx3WxzoW3yr55XgmEAID8o6Kwy4Gi/SVNIAB9PSY6OfSJ+VWCMeEKxhrZMDMAd3KtP8ZhfuJCSH/6G6wfGV7nvYR60NZuIKJFqN1mwnF43jibJ+T+X2rqIuY+BBjyvhollCoGpjwFQfOCTN7QK7KsgzGGUVJMJYbc4tlWxK3dEhy9e2D+JaUO7PWJTOEIZC4CH3AGOkGcKLKa7wxqNk5LAPzKerqsoaVoK1CTKPrJeWd58zB8dR+Z86rEw6lCQTLTBlA1+z3pNUV3e4a7WlMfs3cQ4xdmrMLz0hqbpTCQ7iVuVufOOVaHNE21Z/NvXizka5iQ4HjZw+vlG/3Vje4b3PBOg3PbaIs+iG9GrDfMAw1lHMfnxReBFKD/0kQGdceprQOAKAe2zSWPs9RB61W5zhPClieN7GmbrWSf+amN3lMtLtGJItRh6YT37jsnmyN2TZXx1xeI+BYmrOjrkSPaSMuOBwzTmOQjyRKFCxs2GzxkqkFvuMMhhYuvLuyK2UByot/aUyAxQWLAcVW3kSV56KQz3OFv3R9Auvzm7uH+GS6GNrO4AUBPDhQpzl0W/4b+s+MjMRT/yxCkHmlosSndP1ev50veEzSsfAUarLssV4xIHM9INY71nl9+KG9pIqMy0pwKzVIiYQHCrTMudXAhsZ/KhWpl9ATiWmAggd/eC/S8t3WePVe31a10ix5Sdhlx4B+DJr2Cgwg+7vJkzvn1WunGPdceCwXlfRJP6taxLBWHhunIprFz0fWijgQH+8sn8iZ5UzlzKaGpOJaGtfR7FqD6B67wYG6reE0xeDHfyjwXT1x9QDBetjcqZk88p0zUQBUu74yKStdlzzh1eH5ZVOEmcilJiJz0obGXo7OaY60JVFdD727rUBhDI/qc+Va4WVBbUKAlOo6FjxLVbj6BNq69PcA5jlzrc0N/j871RVolv7iyRgadHvtrWjyxSBaGjpSrFfV+LujS6l7HkRi+LGz0Pa6KDuLEoX7MZWeuNCPDGL1ru01qLdJxlZLQOi7EsuYcafTKkmzHLFGdS4C0vmcYiX0/7sg62ykIyA/6TWzwoYIHv1LSP9eZ8CGUxul4z8pdzv3irPYuN9PSqy1uXHloSUAX6e2JquaOL+/rGacHgiRKVBx4z5+xCbxuKZ2flEdWrkMd6d/piiE4QQ0hwrIKlK7veDFoaMXFoKCp2vvOqcICmplaBnr0Clgi5qkoxvgDt00K+3V44IC1aHGlN1xrMUBIqX1y1HydqtvT1pJtbB1tYMyVwsyCih0HkVI5ceBLGJGZOJtwm+lyLvskpo/ucgtBQ6jfseIbdEEW4s/PBcBILROnHPk/OeI8mQCldMdvJFDpm8lgIJWfFS1b9sBRCVSNYj6TT5ExnM0Pz5oMUZ0qsq6cpNB6Z7qqMMCezH/5+TsYWTI0/IkUBKsH9OWygsJJgUgdmyQGLXzLQM5PrSJ41DzcY3jWVQnVOFRKW+Qkv56zyFEypvHqup9ZX73yDttH5waiyUw0f4D7j8hgGbaSEoVA+oSSwux1kiiLKX9IDDTMXBmCT4Xr+5NOycN+Ly1m9on8C8BCVnXp3KIV+ymiHR0/YcaOsrVnyAvtVHpBEsQBHgR2qa79FvQJ9KicY0PHA13WLbfWEeu8xf8X77gmdWajYNvVMqJZ3Nm4cDYeyoez1j7VUpdVuwLTxSaQR8z450CYsMvto0PqW0uVeqHvKzWa5r/Il+QpavjGSJDCHwDFK45/knCNKYRLe8p3V+xY/T7yVmTt1ubyLx8vCImQrwXy/NLxxp4aNGY4/T/K8C0EJTseFiFOJqFxer9i1438DVDDFSi59fFISV7qejpPj70wugolZWo7ihjAk0wkjOX8SLRbmaVhjyH9fUVuNdyxxb07/D+FobCp+nLTKEEN8wwMTuSRtctIT3H6dSMTIJBnpsaIp1xj6MFPlUjGg5IZaePlDEPaT6A7CbCJgQaddgNljPNrsplnGNRyGumf2nQqrIJaS1ohGilSxUTgGcXD9xBlS9nNgH3Hzh4+h7wg98uO4K30APgYp41lPWK5qly5WgJ4ggb6LWM3jpCSJbSvBOZSLrr+FlehgqywdlHdQmdJWja92TfpvxKbM3pvDtdYv3loJosNx66/uUX3GPuj5OqRPIK5dxc7gMZh9hY1L/u2ohNpQRS6Nqx68S5a72DY39fAm3hyNWuPV21EBPzZuO5rcs4zFLt7GzMuvR4egKOcG5tcFpAuZbphusk+yRZy/6i6+2r5zEDroQtzLnF/WpM1Rj0r6HCAF3C1p/rQA1NwcffjSARFKu6SZFfPVwkPzrqJLnunQXlm+I08NncBsarFo5mX3tYTJM/58qajUC7SXodTl4heRYtruqdWQzlFmjamtDCZhMSaopVK1XSac+A1LBndgNoBpE53IwgWXp5FqenGkt8Y7k+v0fH3NSh0OF0vAIzue37EmCVo96N3fnimOycF4SH+Exx1voIX/aSC1YYaBa0ZoS4rq4KAW04XW7UKFbbGTd/nznxmZzaRCIUeCEga5BMx0UrX3Wmhf5b+7uPZVpZrLeYQcvOOFSCBNCE6ns7kpZk72cxhObUTEGNWHEkABLU9gE4m1faFs0Qiytc33lZJMbf/L1zizDmoSyuOxIJKS+lM/qzbhpCjNOq/16pNrV3bkbR8WykQ/CTOjGLgUMUvJLLh+JFvmXBYQyhUZ+OXHapxzBpF/lGzvJRctgGGzJ+tWPT0u6doiRJ/miEq+nc8Nt6mGB5s+3BakZaieJQvmytvO5GEZ8zjNilB7zQomsVQmTIvLs4CU6hWZq75xuvjwxlppq6zuwwqpxC10H1CtrBOt+BCCZ7nyHgHbTfJaPI1BLVhxQmogwIOvnvmLQThIDVmXDcdyEUYdItu7SjIRvL2QDkVu93QwvZTsw00sVOnwduVkbvcnzK/Kuj45UTfYnosE3/nW/bpwaTO2fq4Zm68D3SCm8yPh/VzMbNAnli2fdtVv4WpQPY7iBwOGQdflx+Sk93FzGPRupN/6nHjgySvFMyPmesCTkIHrJ/vh6e/PpzAyePfxVMI3DQAm8Jy+8xFflXW6Za1MLxa5e8BIHIxW8LOcPmOfRM4F6p1SkhlU/Xp1CJvWFWNmv+3hmfqDWFknWlfWbrErUU5A0uODCUV2nh99jbCoWGhKezP4illEbadPNxjuZ21OZoL/5Mobv+foNC7lGYyoHQ91dUsCo0hp6ny4Kimuqc+ZPGh3izRFAqdIEj0PALqPLdlXGpKuyooiVIVnctzvi4bY+fJrzYp61USJ9DjTosfg3sy4xKIzjjbcUTkylMWEdZDkMKownTEq+z98QdfMK8Z5f+is7hn+jn6bA98y/erAgkYAM+6XlsRnOjNqR9LsCIuPyz1tJTbGCHDQTWyuqoQ0ES8VDX80QXyL1TZrEdDMB/ooMmy4eC16k6//fTyYvXvtkrXiqNudZixRN4IGEOcrvwLr3pY5lkWYure1nntP4sEW7HM2nwUDvwjcyL8OY4TMiRj3mqqLyAAtv1ssuoqitjcKgAAAImGqa0GGFOtDKXsAMwuqcx8vbJgHpFE/WNd2ljry/zX1x/FLa857EYuFCfbqlryuUvCG4rnyIAAA=",
    description: "Chocolate-flavored iced coffee"
  },
  {
    id: 104,
    category:"IceCoffee",
    name: "Iced Caramel",
    price: 13000,
    image: "https://th.bing.com/th/id/OIP.1682rRQ9dU2mAIG-4ouGvAHaHa?w=206&h=206&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    description: "Cold latte with rich caramel syrup"
  },{
    id: 105,
    category:"IceCoffee",
    name: "Ice Vanilla Latte",
    price: 11000,
    image: "https://th.bing.com/th/id/OIP.YYYX2VJF-Do4NGqLWvjsNgHaI9?w=186&h=225&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    description: "Refreshing iced coffee with vanilla notes"
  },{
    id: 106,
    category:"IceCoffee",
    name: "Ice Hazelnut ",
    price: 17000,
    image: "https://th.bing.com/th/id/OIP.M4cTJHCCreVCIK7CZ4zUwwHaHa?w=216&h=216&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    description: "Smooth iced coffee with hazalnut flavor"
  },{
    id: 107,
    category:"IceCoffee",
    name: "Cold Brew",
    price: 16000,
    image: "data:image/webp;base64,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",
    description: "Coffee brewed slowly in cold water for a smoother taste"
  },{
    id: 108,
    category:"IceCoffee",
    name: "Nitro Cold Brew",
    price: 15000,
    image: "https://th.bing.com/th/id/OIP.UJUmH4H1JvkdiVLJFZScJQHaEK?w=322&h=181&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    description: "Cold brew infused with nitrogen for a creamy texture"
  },{
    id: 109,
    category:"IceCoffee",
    name: "Coffee Frappe",
    price: 18000,
    image: "https://th.bing.com/th/id/OIP.2HumxTu5iO6-KwBhQPV_BQHaEO?w=304&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    description: "Blended iced coffee with a thick and refreshing texture"
  },{
    id: 110,
    category:"IceCoffee",
    name: "Caramel Frappe",
    price: 13000,
    image: "https://th.bing.com/th/id/OIP.VwQ2Ou9FyZLuIVxV4dAlywHaLH?w=186&h=279&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    description: "Coffee frappe mixed with caramel sauce"
  },{
    id: 111,
    category:"IceCoffee",
    name: "Mocha Frappe",
    price: 19000,
    image: "https://th.bing.com/th/id/OIP.WEIf7qBQIURqGs0_IwOAQgHaE8?w=208&h=139&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    description: "Chocolate and coffee blended with ice"
  },
];

// Tea and Matcha

export const TeaMatcha= [
  {
    id: 201,
    category:"TeaMatcha",
    name: "Green Tea",
    price: 12000,
    image: "https://www.bing.com/th/id/OIP.cpPzy88fMBgjzq0o2QDm4QHaE9?w=193&h=135&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=3.1&rm=2",
    description: "Fresh and healthy brewed green tea"
  },
  {
    id: 202,
    category:"TeaMatcha",
    name: "Matcha Latte",
    price: 10000,
    image: "https://www.bing.com/th/id/OIP.G4vWscDnPMBmTEvK3aFitAHaJ4?w=193&h=257&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=3.1&rm=2",
    description: "Premium matcha powder blended with milk"
  },
  {
    id: 203,
    category:"TeaMatcha",
    name: "Thai Tea",
    price: 12000,
    image: "https://th.bing.com/th/id/OIP.j0dLoTc2oEfYzzq1cP5begHaFj?w=223&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    description:"Sweet and creamy tradition Thai tea",
  },
  {
    id: 204,
    category:"TeaMatcha",
    name: "Black Tea",
    price: 13000,
    image: "https://www.bing.com/th/id/OIP.idbln5TkRLYIwvjwySAwnwHaE9?w=193&h=135&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=3.1&rm=2",
    description: "Strong tea with caffeine"
  },{
    id: 205,
    category:"TeaMatcha",
    name: "Oolong Tea",
    price: 11000,
    image: "https://thfvnext.bing.com/th/id/OIP.kKvT8v2-rkPuwoT_TVG6ogHaE8?w=255&h=180&c=7&r=0&o=7&cb=thfvnextfalcon2&dpr=1.3&pid=1.7&rm=3",
    description: "Smooth tea with a unique flavor."
  },{
    id: 206,
    category:"TeaMatcha",
    name: "Herbal Tea",
    price: 17000,
    image: "https://thfvnext.bing.com/th/id/OIP.KG1GKHr394N3B5YvmDLCjwHaFj?w=218&h=180&c=7&r=0&o=7&cb=thfvnextfalcon2&dpr=1.3&pid=1.7&rm=3",
    description: "Tea made from herbs and flowers."
  },{
    id: 207,
    category:"TeaMatcha",
    name: "Jasmine Tea",
    price: 15000,
    image: "https://thfvnext.bing.com/th/id/OIP.UQlTIB0Z1bzfz-nv2rKO_QHaFH?w=255&h=180&c=7&r=0&o=7&cb=thfvnextfalcon2&dpr=1.3&pid=1.7&rm=3",
    description: "Fragrant tea scented with jasmine flowers."
  },{
    id: 208,
    category:"TeaMatcha",
    name: "Peppermint Tea",
    price: 13000,
    image: "https://thfvnext.bing.com/th/id/OIP.1WiMxkCqTfT-OFTjGGqjBAHaEJ?w=329&h=185&c=7&r=0&o=7&cb=thfvnextfalcon2&dpr=1.3&pid=1.7&rm=3",
    description: "Refreshing tea with a minty taste."
  },{
    id: 209,
    category:"TeaMatcha",
    name: "Chamomile Tea",
    price: 16000,
    image: "https://thfvnext.bing.com/th/id/OIP.4-FUXjF_MCh7J2XbhiSOYgHaE7?w=281&h=188&c=7&r=0&o=7&cb=thfvnextfalcon2&dpr=1.3&pid=1.7&rm=3",
    description: "Calming tea for relaxation."
  },{
    id: 210,
    category:"TeaMatcha",
    name: "Ginger Tea",
    price: 13000,
    image: "https://thfvnext.bing.com/th/id/OIP.NdLhQBlXiSIc6Lzuh1CgcwHaEP?w=260&h=180&c=7&r=0&o=7&cb=thfvnextfalcon2&dpr=1.3&pid=1.7&rm=3",
    description: "Spicy tea made from ginger root. ☕️🍃"
  },{
    id: 211,
    category:"TeaMatcha",
    name: "Matcha Dream",
    price: 15000,
    image: "https://thfvnext.bing.com/th/id/OIP.GqTi9KCr50dE1X2LfHiZPgHaLH?w=120&h=180&c=7&r=0&o=7&cb=thfvnextfalcon2&dpr=1.3&pid=1.7&rm=3",
    description: "Rich matcha flavor with a smooth and refreshing taste."
  },{
    id: 212,
    category:"TeaMatcha",
    name: "Matcha Delight",
    price: 13000,
    image: "https://meltmeal.com/wp-content/uploads/2025/07/meryem.ben24_93682_A_tall_iced_matcha_latte_with_layers_of_cr_cd396a4e-1834-449c-b4cb-4a04d3867c31_1.webp",
    description: "A delicious treat with a natural green tea aroma."
  },{
    id: 213,
    category:"TeaMatcha",
    name: "Emerald Matcha",
    price: 15000,
    image: "https://thfvnext.bing.com/th/id/OIP.K1rsI8azPnhldme0w_2dSAHaEJ?w=305&h=180&c=7&r=0&o=7&cb=thfvnextfalcon2&dpr=1.3&pid=1.7&rm=3",
    description: "Fresh, vibrant, and full of matcha goodness."
  },{
    id: 214,
    category:"TeaMatcha",
    name: "Zen Matcha",
    price: 16000,
    image: "https://thfvnext.bing.com/th/id/OIP.2tU06pHM8xqbgmv-9Nk3sAHaEK?w=324&h=182&c=7&r=0&o=7&cb=thfvnextfalcon2&dpr=1.3&pid=1.7&rm=3",
    description: "A calming and flavorful matcha experience. 🍵💚."
  }
]

// CATE

export const Cake= [
{
    id: 301,
    category:"Cake",
    name: "Chocolate Cake",
    price: 12000,
    image: "https://thfvnext.bing.com/th/id/OIP.AfxN-9qdB_d8xoRiX0FpSQHaE2?w=277&h=182&c=7&r=0&o=7&cb=thfvnextfalcon2&dpr=1.3&pid=1.7&rm=3",
    description: "Rich and delicious chocolate-flavored cake.",
  },
  {
    id: 302,
    category:"Cake",
    name: "Vanilla Cake",
    price: 10000,
    image: "https://thfvnext.bing.com/th/id/OIP.X2WI9VMZtSk6TQLpb3vyQwHaE7?w=208&h=139&c=7&r=0&o=7&cb=thfvnextfalcon2&dpr=1.3&pid=1.7&rm=3",
    description: "Soft cake with a sweet vanilla flavor.",
  },
   {
    id: 303,
    category:"Cake",
    name: "Strawberry Cake",
    price: 12000,
    image: "https://thfvnext.bing.com/th/id/OIP.n3dmztaZ5QyG9n0UIb-XBQHaFj?w=208&h=156&c=7&r=0&o=7&cb=thfvnextfalcon2&dpr=1.3&pid=1.7&rm=3",
    description: "Cake made with fresh strawberries.",
  },
  {
    id: 304,
    category:"Cake",
    name: "Red Velvet ",
    price: 13000,
    image: "https://thfvnext.bing.com/th/id/OIP.rYjrkgVlnuN8-tmEG0VzzwHaHa?w=208&h=208&c=7&r=0&o=7&cb=thfvnextfalcon2&dpr=1.3&pid=1.7&rm=3",
    description: "Smooth cake with a mild cocoa taste.",
  },{
    id: 305,
    category:"Cake",
    name: "Cheesecake",
    price: 11000,
    image: "https://thfvnext.bing.com/th/id/OIP.QwP-tE4nfIuc4gpgE2i6IQHaE8?w=289&h=193&c=7&r=0&o=7&cb=thfvnextfalcon2&dpr=1.3&pid=1.7&rm=3",
    description: "Creamy cake made with cheese.",
  },{
    id: 306,
    category:"Cake",
    name: "Black Forest ",
    price: 17000,
    image: "https://thfvnext.bing.com/th/id/OIP.ItSk_Ea36WgIC-p7Sls_HwHaLH?w=204&h=306&c=7&r=0&o=7&cb=thfvnextfalcon2&dpr=1.3&pid=1.7&rm=3",
    description: "Chocolate cake with cherries and cream.",
  },{
    id: 307,
    category:"Cake",
    name: "Carrot Cake",
    price: 15000,
    image: "https://thfvnext.bing.com/th/id/OIP.pxDtm6uT9Ipm5dhAl6MyJAHaFW?w=208&h=150&c=7&r=0&o=7&cb=thfvnextfalcon2&dpr=1.3&pid=1.7&rm=3",
    description: "Moist cake made with grated carrots.",
  },{
    id: 308,
    category:"Cake",
    name: "Fruit Cake",
    price: 13000,
    image: "https://thfvnext.bing.com/th/id/OIP.13DgO9kL8TTngexhapAgBwHaE8?w=278&h=186&c=7&r=0&o=7&cb=thfvnextfalcon2&dpr=1.3&pid=1.7&rm=3",
    description: "Cake filled with dried or fresh fruits",
  },{
    id: 309,
    category:"Cake",
    name: "Coffee Cake",
    price: 16000,
    image: "https://thfvnext.bing.com/th/id/OIP.Cxnbr3AEslkGCjhMJ1KFFQHaJQ?w=208&h=260&c=7&r=0&o=7&cb=thfvnextfalcon2&dpr=1.3&pid=1.7&rm=3",
    description: "Cake flavored with coffee.",
  },{
    id: 310,
    category:"Cake",
    name: "Lemon Cake",
    price: 14000,
    image: "https://thfvnext.bing.com/th/id/OIP.17Xvb1ZIhf9_KAUZ2QRjjwAAAA?w=204&h=306&c=7&r=0&o=7&cb=thfvnextfalcon2&dpr=1.3&pid=1.7&rm=3",
    description: "Light cake with a refreshing lemon taste. 🍰✨",
  },
  {
    id: 311,
    category:"Cake",
    name: "Blueberry Cake",
    price: 9000,
    image: "https://thfvnext.bing.com/th/id/OIP.KMrTxY3rEAQfyhujlAff1gHaLG?w=115&h=180&c=7&r=0&o=7&cb=thfvnextfalcon2&dpr=1.3&pid=1.7&rm=3",
    description: "A soft cake filled with juicy blueberries.",
  },
  {
    id: 312,
    category:"Cake",
    name: "Lemon Sunshine ",
    price: 10000,
    image: "https://thfvnext.bing.com/th/id/OIP.l7EfnD2mR5pFIcxGsGxuuQHaLG?w=146&h=199&c=7&r=0&o=7&cb=thfvnextfalcon2&dpr=1.3&pid=1.7&rm=3",
    description: "A refreshing cake with a tangy lemon flavor.",
  },
  {
    id: 313,
    category:"Cake",
    name: "Mango Paradise ",
    price: 7000,
    image: "https://thfvnext.bing.com/th/id/OIP._pNNiuZgwq7Gzeb1o2_uNwHaHa?w=189&h=189&c=7&r=0&o=7&cb=thfvnextfalcon2&dpr=1.3&pid=1.7&rm=3",
    description: "A tropical cake made with fresh mango flavor. ✨🍰",
  },
  {
    id: 314,
    category:"Cake",
    price: "8000",
    name: "Red Velvet Love",
    image: "https://thfvnext.bing.com/th/id/OIP.wCshliM3N5GPG1qKIg0o3wHaHa?w=208&h=208&c=7&r=0&o=7&cb=thfvnextfalcon2&dpr=1.3&pid=1.7&rm=3",
    description: "A smooth and velvety cake with cream cheese frosting.",
  },
  {
    id: 315,
    category:"Cake",
    name: "RainbowSur",
    price: 7000,
    image: "https://thfvnext.bing.com/th/id/OIP.K4kb7Fu3TGvqaNtLUWggHgHaHa?w=208&h=208&c=7&r=0&o=7&cb=thfvnextfalcon2&dpr=1.3&pid=1.7&rm=3",
    description: "A colorful cake perfect for celebrations. ✨🍰",
  },
  {
    id: 316,
    category:"Cake",
    name: "Black Forest ",
    price: 11000,
    image: "https://thfvnext.bing.com/th/id/OIP.bq5axBdB4wPApyiVcONKrwHaHa?w=196&h=196&c=7&r=0&o=7&cb=thfvnextfalcon2&dpr=1.3&pid=1.7&rm=3",
    description: "Chocolate cake layered with cherries and cream.",
  },
  {
    id: 317,
    category:"Cake",
    name: "Caramel Crunch",
    price: 9000,
    image: "https://thfvnext.bing.com/th/id/OIP.mxMpDNn5AiJM9G4Us5xyKwHaEJ?w=334&h=187&c=7&r=0&o=7&cb=thfvnextfalcon2&dpr=1.3&pid=1.7&rm=3",
    description: "A sweet caramel cake with a crunchy texture.",
  },
  {
    id: 318,
    category:"Cake",
    name: "Oreo Crunch ",
    price: 8000,
    image: "https://thfvnext.bing.com/th/id/OIP.efZebUFzkurVDwQjCXmDOQHaHa?w=208&h=208&c=7&r=0&o=7&cb=thfvnextfalcon2&dpr=1.3&pid=1.7&rm=3",
    description: "A creamy cake loaded with Oreo cookie pieces.",
  },
]