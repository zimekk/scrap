import type { Balance } from "./types";
// yyyy-mm-19 183
// yyyy-mm-15 938
// yyyy-mm-25 379
// yyyy-mm-01 818
// yyyy-mm-01 828
// yyyy-mm-01 102

const MB = 1;
const GB = 1_000 * MB;

export const balance: Balance = [
  {
    date: "2027-01-01",
    number: "183",
    amount: 2.95, // ważne do 18 stycznia 2027
    net: 1.96 * GB,
    roaming: 10.13 * GB,
    min: 108,
    sms: 84,
    // operations: [],
  },
  {
    date: "2027-01-01",
    number: "938",
    amount: 5.29, // ważne do 14 listopada 2027
    net: 1.29 * GB,
    roaming: 1.87 * GB,
    min: 122,
    sms: 60,
    // operations: [],
  },
  {
    date: "2027-01-01",
    number: "379",
    amount: 1.36, // ważne do 24 grudnia 2027
    net: 4.2 * GB,
    roaming: 11.26 * GB,
    min: "1:22",
    sms: 130,
    // operations: [],
  },
  {
    date: "2027-01-01",
    number: "818",
    amount: 2.97, // ważne do 30 listopada 2027
    net: 1.81 * GB,
    roaming: 3.37 * GB,
    min: 255,
    sms: 141,
    // operations: [],
  },
  {
    date: "2027-01-01",
    number: "828",
    // amount: 0, // ważne do 31 grudnia 2027
    // amount: 10, // ważne do 2 stycznia 2028
    amount: 0.97, // ważne do 2 stycznia 2028
    // net: 0 * MB,
    net: 2 * GB,
    // roaming: 13.51 * GB,
    roaming: 16.89 * GB,
    min: "74:56",
    sms: 66,
    operations: [
      { amount: 10 },
      {
        amount: -9,
        net: "2GB", // Pakiet 2 GB bez terminu ważności
      },
    ],
  },
  {
    date: "2027-01-01",
    number: "796",
    // amount: 143.51, // tracą ważność dziś / stracą ważność jutro / straciły ważność
    // amount: 148.51, // stracą ważność za 5 dni / konto utraciło ważność / tracą ważność dziś
    amount: 143.51, // stracą ważność za 2 dni / konto utraciło ważność / tracą ważność dziś
    // net: 5.46 * GB,
    net: 6.46 * GB,
    // roaming: 9.39 * GB,
    roaming: 11.27 * GB,
    min: 10,
    sms: 100,
    operations: [
      { amount: 5 },
      {
        amount: -5,
        net: "1GB", // Pakiet 1 GB na 30 dni
      },
    ],
  },
  {
    date: "2027-01-01",
    number: "102",
    roaming: 15 * GB,
    net: 150.47 * GB,
  },
];
