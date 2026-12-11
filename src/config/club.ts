export const club = {
    name: 'Vara-Bjertorp Golfklubb',
    shortName: 'VBJGK',
    address: {
        street: 'Fyrunga Bjertorp 10',
        postalCode: '535 91',
        city: 'Kvänum',
    },
    phone: '0512-20261',
    email: 'info@vara-bjertorpgk.se',
    social: {
        facebook: 'https://www.facebook.com/profile.php?id=100063804692966',
        instagram: 'https://www.instagram.com/varabjertorpgk/',
    },
} as const;

export const clubMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${club.name}, ${club.address.street}, ${club.address.postalCode} ${club.address.city}`,
)}`;
