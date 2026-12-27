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
    date: "2026-12-30",
    number: "183",
    amount: 2.95, // ważne do 18 stycznia 2027
    net: 1.98 * GB,
    roaming: 9.28 * GB,
    min: 108,
    sms: 84,
    operations: [],
  },
  {
    date: "2026-12-30",
    number: "938",
    amount: 5.29, // ważne do 14 listopada 2027
    net: 1.29 * GB,
    roaming: 1.71 * GB,
    min: 126,
    sms: 60,
    // operations: [],
  },
  {
    date: "2026-12-30",
    number: "379",
    amount: 1.36, // ważne do 24 grudnia 2027
    net: 4.33 * GB,
    roaming: 10.31 * GB,
    min: "1:22",
    sms: 130,
    operations: [],
  },
  {
    date: "2026-12-30",
    number: "818",
    amount: 2.97, // ważne do 30 listopada 2027
    net: 1.81 * GB,
    roaming: 3.09 * GB,
    min: 255,
    sms: 141,
    // operations: [],
  },
  {
    date: "2026-12-30",
    number: "828",
    amount: 4.25, // ważne do 31 grudnia 2027
    net: 434 * MB,
    roaming: 12.37 * GB,
    min: "78:21",
    sms: 67,
    operations: [],
  },
  {
    date: "2026-12-30",
    number: "796",
    // amount: 143.51, // tracą ważność dziś / stracą ważność jutro / straciły ważność
    // amount: 148.51, // stracą ważność za 5 dni / konto utraciło ważność / tracą ważność dziś
    amount: 143.51, // stracą ważność za 2 dni / konto utraciło ważność / tracą ważność dziś
    net: 6.36 * GB,
    roaming: 10.32 * GB,
    min: 10,
    sms: 100,
    operations: [],
  },
  {
    date: "2026-12-30",
    number: "102",
    roaming: 10.3 * GB,
    net: 149.3 * GB,
  },

  {
    date: "2026-12-27",
    number: "183",
    amount: 2.95, // ważne do 18 stycznia 2027
    net: 2.17 * GB,
    roaming: 9.28 * GB,
    min: 108,
    sms: 84,
    operations: [],
  },
  {
    date: "2026-12-27",
    number: "938",
    amount: 5.29, // ważne do 14 listopada 2027
    net: 1.29 * GB,
    roaming: 1.71 * GB,
    min: 126,
    sms: 60,
    // operations: [],
  },
  {
    date: "2026-12-27",
    number: "379",
    amount: 1.36, // ważne do 24 grudnia 2027
    net: 5.81 * GB,
    roaming: 10.31 * GB,
    min: "1:22",
    sms: 130,
    operations: [],
  },
  {
    date: "2026-12-27",
    number: "818",
    amount: 2.97, // ważne do 30 listopada 2027
    net: 1.82 * GB,
    roaming: 3.09 * GB,
    min: 255,
    sms: 141,
    // operations: [],
  },
  {
    date: "2026-12-27",
    number: "828",
    amount: 4.25, // ważne do 31 grudnia 2027
    net: 995 * MB,
    roaming: 12.37 * GB,
    min: "78:55",
    sms: 67,
    operations: [],
  },
  {
    date: "2026-12-27",
    number: "796",
    // amount: 143.51, // tracą ważność dziś / stracą ważność jutro / straciły ważność
    // amount: 148.51, // stracą ważność za 5 dni / konto utraciło ważność / tracą ważność dziś
    amount: 143.51, // stracą ważność za 5 dni / konto utraciło ważność / tracą ważność dziś
    // net: 5.46 * GB,
    net: 6.46 * GB,
    roaming: 8.6 * GB,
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
    date: "2026-12-27",
    number: "102",
    roaming: 10.3 * GB,
    net: 149.3 * GB,
  },

  {
    date: "2026-12-20",
    number: "183",
    // amount: 1.95, // ważne do 18 grudnia 2027
    // amount: 11.95, // ważne do 18 stycznia 2027
    amount: 2.95, // ważne do 18 stycznia 2027
    // net: 504 * MB,
    net: 2.49 * GB,
    // roaming: 9.28 * GB,
    roaming: 12.37 * GB,
    min: 108,
    sms: 90,
    operations: [
      { amount: 10 },
      {
        amount: -9,
        net: "2GB", // Pakiet 2 GB bez terminu ważności
      },
    ],
  },
  {
    date: "2026-12-20",
    number: "938",
    amount: 5.29, // ważne do 14 listopada 2027
    net: 1.32 * GB,
    roaming: 1.71 * GB,
    min: 130,
    sms: 82,
    // operations: [],
  },
  {
    date: "2026-12-20",
    number: "379",
    amount: 1.36, // ważne do 24 grudnia 2027
    net: 7.24 * GB,
    roaming: 10.31 * GB,
    min: "1:22",
    sms: 130,
    operations: [],
  },
  {
    date: "2026-12-20",
    number: "818",
    amount: 2.97, // ważne do 30 listopada 2027
    net: 1.87 * GB,
    roaming: 3.09 * GB,
    min: 255,
    sms: 141,
    // operations: [],
  },
  {
    date: "2026-12-20",
    number: "828",
    // amount: 3.25, // ważne do 31 grudnia 2027
    // amount: 13.25, // ważne do 31 grudnia 2027
    amount: 4.25, // ważne do 31 grudnia 2027
    // net: 226 * MB,
    net: 2.22 * GB,
    roaming: 12.37 * GB,
    min: "81:06",
    sms: 67,
    operations: [
      { amount: 10 },
      {
        amount: -9,
        net: "2GB", // Pakiet 2 GB bez terminu ważności
      },
    ],
  },
  {
    date: "2026-12-20",
    number: "796",
    // amount: 143.51, // tracą ważność dziś / stracą ważność jutro / straciły ważność
    // amount: 148.51, // stracą ważność za 5 dni / konto utraciło ważność / tracą ważność dziś
    amount: 143.51, // stracą ważność za 5 dni / konto utraciło ważność / tracą ważność dziś
    // net: 4.56 * GB,
    net: 5.56 * GB,
    roaming: 10.32 * GB,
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
    date: "2026-12-20",
    number: "102",
    roaming: 10.3 * GB,
    net: 150.48 * GB,
  },

  {
    date: "2026-12-15",
    number: "183",
    amount: 1.95, // ważne do 18 grudnia 2027
    net: 967 * MB,
    roaming: 9.28 * GB,
    min: 110,
    sms: 92,
    // operations: [],
  },
  {
    date: "2026-12-15",
    number: "938",
    amount: 5.29, // ważne do 14 listopada 2027
    net: 1.33 * GB,
    roaming: 1.71 * GB,
    min: 130,
    sms: 86,
    // operations: [],
  },
  {
    date: "2026-12-15",
    number: "379",
    amount: 1.36, // ważne do 24 grudnia 2027
    net: 8.5 * GB,
    roaming: 10.31 * GB,
    min: "1:22",
    sms: 130,
    operations: [],
  },
  {
    date: "2026-12-15",
    number: "818",
    amount: 2.97, // ważne do 30 listopada 2027
    net: 1.95 * GB,
    roaming: 3.09 * GB,
    min: 255,
    sms: 141,
    // operations: [],
  },
  {
    date: "2026-12-15",
    number: "828",
    amount: 3.25, // ważne do 31 grudnia 2027
    net: 918 * MB,
    roaming: 12.37 * GB,
    min: "81:23",
    sms: 67,
    operations: [],
  },
  {
    date: "2026-12-15",
    number: "796",
    // amount: 143.51, // tracą ważność dziś / stracą ważność jutro / straciły ważność
    // amount: 148.51, // stracą ważność za 5 dni / konto utraciło ważność / tracą ważność dziś
    amount: 143.51, // stracą ważność za 5 dni / konto utraciło ważność / tracą ważność dziś
    // net: 3.76 * GB,
    net: 4.74 * GB,
    roaming: 10.32 * GB,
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
    date: "2026-12-15",
    number: "102",
    roaming: 10.3 * GB,
    net: 150.48 * GB,
  },

  {
    date: "2026-12-10",
    number: "183",
    amount: 1.95, // ważne do 18 grudnia 2027
    net: 1.38 * GB,
    roaming: 9.28 * GB,
    min: 110,
    sms: 92,
    // operations: [],
  },
  {
    date: "2026-12-10",
    number: "938",
    amount: 5.29, // ważne do 14 listopada 2027
    net: 1.35 * GB,
    roaming: 1.71 * GB,
    min: 130,
    sms: 86,
    // operations: [],
  },
  {
    date: "2026-12-10",
    number: "379",
    amount: 1.36, // ważne do 24 grudnia 2027
    net: 9.92 * GB,
    roaming: 10.31 * GB,
    min: "1:22",
    sms: 130,
    operations: [],
  },
  {
    date: "2026-12-10",
    number: "818",
    amount: 2.97, // ważne do 30 listopada 2027
    net: 2 * GB,
    roaming: 3.09 * GB,
    min: 255,
    sms: 141,
    // operations: [],
  },
  {
    date: "2026-12-10",
    number: "828",
    amount: 3.25, // ważne do 31 grudnia 2027
    net: 1.65 * GB,
    roaming: 12.37 * GB,
    min: "81:48",
    sms: 67,
    operations: [],
  },
  {
    date: "2026-12-10",
    number: "796",
    // amount: 143.51, // tracą ważność dziś / stracą ważność jutro / straciły ważność
    // amount: 148.51, // stracą ważność za 5 dni / konto utraciło ważność / tracą ważność dziś
    amount: 143.51, // stracą ważność za 5 dni / konto utraciło ważność / tracą ważność dziś
    // net: 3.23 * GB,
    // net: 3.19 * GB,
    net: 4.19 * GB,
    // roaming: 8.6 * GB,
    roaming: 10.32 * GB,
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
    date: "2026-12-10",
    number: "102",
    roaming: 10.3 * GB,
    net: 150.48 * GB,
  },

  {
    date: "2026-12-09",
    number: "379",
    amount: 26.36, // ważne do 24 grudnia 2027
    net: 0 * GB,
    roaming: 10.31 * GB,
    min: "1:22",
    sms: 130,
    operations: [],
  },

  {
    date: "2026-12-05",
    number: "183",
    amount: 1.95, // ważne do 18 grudnia 2027
    net: 1.68 * GB,
    roaming: 11 * GB,
    min: 110,
    sms: 92,
    // operations: [],
  },
  {
    date: "2026-12-05",
    number: "938",
    amount: 5.29, // ważne do 14 listopada 2027
    net: 1.36 * GB,
    roaming: 1.71 * GB,
    min: 130,
    sms: 86,
    // operations: [],
  },
  {
    date: "2026-12-05",
    number: "379",
    // amount: 1.37, // ważne do 24 listopada 2027
    amount: 31.37, // ważne do 24 grudnia 2027
    // net: 320 * MB,
    net: 1.31 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
    operations: [
      { amount: 30 },
      {
        amount: -5,
        net: "1GB", // Pakiet 1 GB na 30 dni
      },
    ],
  },
  {
    date: "2026-12-05",
    number: "818",
    amount: 2.97, // ważne do 30 listopada 2027
    net: 2.06 * GB,
    roaming: 3.09 * GB,
    min: 255,
    sms: 141,
    // operations: [],
  },
  {
    date: "2026-12-05",
    number: "828",
    // amount: 2.25, // ważne do 30 listopada 2027
    // amount: 12.25, // ważne do 31 grudnia 2027
    amount: 3.25, // ważne do 31 grudnia 2027
    // net: 9 * MB,
    net: 2 * GB,
    roaming: 12.37 * GB,
    min: "82:33",
    sms: 67,
    operations: [
      { amount: 10 },
      {
        amount: -9,
        net: "2GB", // Pakiet 2 GB bez terminu ważności
      },
    ],
  },
  {
    date: "2026-12-05",
    number: "796",
    // amount: 143.51, // stracą ważność jutro / straciły ważność
    // amount: 148.51, // stracą ważność za 5 dni / konto utraciło ważność / tracą ważność dziś
    amount: 143.51, // stracą ważność za 5 dni / konto utraciło ważność / tracą ważność dziś
    // net: 2.48 * GB,
    net: 3.48 * GB,
    roaming: 6.88 * GB,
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
    date: "2026-12-05",
    number: "102",
    roaming: 10.3 * GB,
    net: 150.48 * GB,
  },

  {
    date: "2026-12-01",
    number: "183",
    amount: 1.95, // ważne do 18 grudnia 2027
    net: 1.91 * GB,
    roaming: 11 * GB,
    min: 111,
    sms: 92,
    // operations: [],
  },
  {
    date: "2026-12-01",
    number: "938",
    amount: 5.29, // ważne do 14 listopada 2027
    net: 1.36 * GB,
    roaming: 1.71 * GB,
    min: 130,
    sms: 86,
    // operations: [],
  },
  {
    date: "2026-12-01",
    number: "379",
    amount: 1.37, // ważne do 24 listopada 2027
    net: 2.14 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
    // operations: [],
  },
  {
    date: "2026-12-01",
    number: "818",
    amount: 2.97, // ważne do 30 listopada 2027
    net: 2.08 * GB,
    roaming: 3.09 * GB,
    min: 255,
    sms: 141,
    // operations: [],
  },
  {
    date: "2026-12-01",
    number: "828",
    amount: 2.25, // ważne do 30 listopada 2027
    net: 391 * MB,
    roaming: 12.37 * GB,
    min: "83:19",
    sms: 67,
    // operations: [],
  },
  {
    date: "2026-12-01",
    number: "796",
    // amount: 143.51, // straciły ważność
    // amount: 148.51, // stracą ważność za 5 dni / konto utraciło ważność / tracą ważność dziś
    amount: 143.51, // stracą ważność za 5 dni / konto utraciło ważność / tracą ważność dziś
    // net: 1.99 * GB,
    net: 2.99 * GB,
    roaming: 5.16 * GB,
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
    date: "2026-12-01",
    number: "102",
    roaming: 10.3 * GB,
    net: 150.48 * GB,
  },

  {
    date: "2026-11-25",
    number: "183",
    // amount: 5.95, // ważne do 18 listopada 2027
    // amount: 25.95, // ważne do 18 grudnia 2027
    amount: 1.95, // ważne do 18 grudnia 2027
    net: 2.19 * GB,
    // roaming: 7.9 * GB,
    roaming: 11 * GB,
    min: 111,
    sms: 95,
    operations: [
      { amount: 20 },
      {
        amount: -9,
        net: "2GB", // Pakiet 2 GB bez terminu ważności
      },
      {
        amount: -15,
        min: 100, // 100 min do innych sieci i na numery stacjonarne
      },
    ],
  },
  {
    date: "2026-11-25",
    number: "938",
    amount: 5.29, // ważne do 14 listopada 2027
    net: 1.41 * GB,
    roaming: 1.71 * GB,
    min: 130,
    sms: 86,
    operations: [],
  },
  {
    date: "2026-11-25",
    number: "379",
    amount: 1.37, // ważne do 24 listopada 2027
    net: 2.98 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
    operations: [],
  },
  {
    date: "2026-11-25",
    number: "818",
    amount: 2.97, // ważne do 30 listopada 2027
    net: 2.11 * GB,
    roaming: 3.09 * GB,
    min: 255,
    sms: 141,
    operations: [],
  },
  {
    date: "2026-11-25",
    number: "828",
    amount: 2.25, // ważne do 30 listopada 2027
    net: 757 * MB,
    roaming: 12.37 * GB,
    min: "83:19",
    sms: 67,
    operations: [],
  },
  {
    date: "2026-11-25",
    number: "796",
    // amount: 143.51, // tracą ważność dziś
    // amount: 148.51, // stracą ważność za 5 dni / konto utraciło ważność / traci ważność dziś
    amount: 143.51, // stracą ważność za 5 dni / konto utraciło ważność / traci ważność dziś
    // net: 1.34 * GB,
    net: 2.34 * GB,
    // roaming: 3.44 * GB,
    roaming: 5.16 * GB,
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
    date: "2026-11-25",
    number: "102",
    roaming: 10.3 * GB,
    net: 148.39 * GB,
  },

  {
    date: "2026-11-20",
    number: "183",
    amount: 5.95, // ważne do 18 listopada 2027
    net: 998 * MB,
    roaming: 7.9 * GB,
    min: "14:46",
    sms: 96,
    // operations: [],
  },
  {
    date: "2026-11-20",
    number: "938",
    amount: 5.29, // ważne do 14 listopada 2027
    net: 1.42 * GB,
    roaming: 1.71 * GB,
    min: 130,
    sms: 86,
    operations: [],
  },
  {
    date: "2026-11-20",
    number: "379",
    amount: 1.37, // ważne do 24 listopada 2027
    net: 5.28 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
    operations: [],
  },
  {
    date: "2026-11-20",
    number: "818",
    amount: 2.97, // ważne do 30 listopada 2027
    net: 2.24 * GB,
    roaming: 3.09 * GB,
    min: 255,
    sms: 141,
    operations: [],
  },
  {
    date: "2026-11-20",
    number: "828",
    amount: 2.25, // ważne do 30 listopada 2027
    net: 1.22 * GB,
    roaming: 12.37 * GB,
    min: "86:23",
    sms: 68,
    operations: [],
  },
  {
    date: "2026-11-20",
    number: "796",
    // amount: 143.51, // tracą ważność dziś
    // amount: 148.51, // stracą ważność za 5 dni / konto utraciło ważność / traci ważność dziś
    amount: 143.51, // stracą ważność za 5 dni / konto utraciło ważność / traci ważność dziś
    // net: 662 * MB,
    net: 1.64 * GB,
    // roaming: 1.71 * GB,
    roaming: 3.44 * GB,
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
    date: "2026-11-20",
    number: "102",
    roaming: 10.3 * GB,
    net: 148.39 * GB,
  },

  {
    date: "2026-11-15",
    number: "183",
    amount: 5.95, // ważne do 18 listopada 2027
    net: 1.32 * GB,
    roaming: 7.9 * GB,
    min: "15:52",
    sms: 105,
    // operations: [],
  },
  {
    date: "2026-11-15",
    number: "938",
    amount: 5.29, // ważne do 14 listopada 2027
    net: 1.45 * GB,
    roaming: 1.71 * GB,
    min: 130,
    sms: 86,
    operations: [],
  },
  {
    date: "2026-11-15",
    number: "379",
    amount: 1.37, // ważne do 24 listopada 2027
    net: 7.21 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
    operations: [],
  },
  {
    date: "2026-11-15",
    number: "818",
    amount: 2.38, // ważne do 30 listopada 2027
    net: 2.42 * GB,
    roaming: 3.09 * GB,
    min: 255,
    sms: 141,
    operations: [],
  },
  {
    date: "2026-11-15",
    number: "828",
    amount: 2.25, // ważne do 30 listopada 2027
    net: 1.71 * GB,
    roaming: 12.37 * GB,
    min: "87:38",
    sms: 71,
    operations: [],
  },
  {
    date: "2026-11-15",
    number: "796",
    // amount: 143.51, // tracą ważność dziś
    // amount: 148.51, // stracą ważność za 5 dni / konto utraciło ważność / traci ważność dziś
    amount: 143.51, // stracą ważność za 5 dni / konto utraciło ważność / traci ważność dziś
    // net: 723 * MB, // stracą ważność za 4 dni
    net: 1.7 * GB,
    // roaming: 1.71 * GB,
    roaming: 3.44 * GB,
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
    date: "2026-11-15",
    number: "102",
    roaming: 10.3 * GB,
    net: 148.39 * GB,
  },

  {
    date: "2026-11-10",
    number: "183",
    amount: 5.95, // ważne do 18 listopada 2027
    net: 1.65 * GB,
    roaming: 7.9 * GB,
    min: "16:11",
    sms: 107,
    // operations: [],
  },
  {
    date: "2026-11-10",
    number: "938",
    // amount: 10.29, // ważne do 14 sierpnia 2027
    amount: 5.29, // ważne do 14 listopada 2027
    // net: 480 * MB,
    net: 1.46 * GB,
    // roaming: 0 * GB,
    roaming: 1.71 * GB,
    min: 130,
    sms: 86,
    operations: [
      {
        amount: -5,
        net: "1GB", // Pakiet 1 GB na 30 dni
      },
    ],
  },
  {
    date: "2026-11-10",
    number: "379",
    // amount: 26.37, // ważne do 24 listopada 2027
    amount: 1.37, // ważne do 24 listopada 2027
    net: 10.25 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
    operations: [],
  },
  {
    date: "2026-11-10",
    number: "818",
    amount: 2.97, // ważne do 30 listopada 2027
    net: 2.42 * GB,
    roaming: 3.09 * GB,
    min: 255,
    sms: 141,
    operations: [],
  },
  {
    date: "2026-11-10",
    number: "828",
    // amount: 1.25, // ważne do 31 października 2027
    // amount: 11.25, // ważne do 30 listopada 2027
    amount: 2.25, // ważne do 30 listopada 2027
    // net: 334 * MB,
    net: 2.32 * GB,
    // roaming: 9.28 * GB,
    roaming: 12.37 * GB,
    min: "90:40",
    sms: 71,
    operations: [
      { amount: 10 },
      {
        amount: -9,
        net: "2GB", // Pakiet 2 GB bez terminu ważności
      },
    ],
  },
  {
    date: "2026-11-10",
    number: "796",
    // amount: 138.51, // traci ważność dziś
    amount: 143.51, // stracą ważność za 5 dni / konto utraciło ważność / traci ważność dziś
    net: 809 * MB,
    roaming: 1.71 * GB,
    min: 10,
    sms: 100,
    operations: [{ amount: 5 }],
  },
  {
    date: "2026-11-10",
    number: "102",
    roaming: 10.3 * GB,
    net: 148.39 * GB,
  },

  {
    date: "2026-11-06",
    number: "818",
    // amount: 11.97, // ważne do 31 lipca 2027
    amount: 2.97, // ważne do 30 listopada 2027
    // net: 487 * MB,
    net: 2.47 * GB,
    roaming: 3.09 * GB,
    min: 255,
    sms: 141,
    operations: [
      {
        amount: -9,
        net: "2GB", // Pakiet 2 GB bez terminu ważności
      },
    ],
  },

  {
    date: "2026-11-05",
    number: "183",
    amount: 5.95, // ważne do 18 listopada 2027
    net: 1.87 * GB,
    roaming: 7.9 * GB,
    min: "24:35",
    sms: 111,
    // operations: [],
  },
  {
    date: "2026-11-05",
    number: "938",
    amount: 10.29, // ważne do 14 sierpnia 2027
    net: 505 * MB,
    roaming: 0 * GB,
    min: 130,
    sms: 91,
    // operations: [],
  },
  {
    date: "2026-11-05",
    number: "379",
    // amount: 1.37, // ważne do 24 października 2027
    amount: 26.37, // ważne do 24 listopada 2027
    net: 2.7 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
    operations: [{ amount: 25 }],
  },
  {
    date: "2026-11-05",
    number: "818",
    amount: 11.97, // ważne do 31 lipca 2027
    net: 524 * MB,
    roaming: 0 * GB,
    min: 255,
    sms: 141,
    // operations: [],
  },
  {
    date: "2026-11-05",
    number: "828",
    amount: 1.25, // ważne do 31 października 2027
    net: 1 * GB,
    roaming: 9.28 * GB,
    min: "94:18",
    sms: 72,
    // operations: [],
  },
  {
    date: "2026-11-05",
    number: "796",
    // amount: 133.51, // straciły ważność
    amount: 138.51, // stracą ważność za 5 dni / konto utraciło ważność / traci ważność dziś
    // net: 893 * MB,
    net: 886 * MB,
    roaming: 1.71 * GB,
    min: 10,
    sms: 100,
    operations: [{ amount: 5 }],
  },
  {
    date: "2026-11-05",
    number: "102",
    roaming: 10.3 * GB,
    net: 148.4 * GB,
  },

  {
    date: "2026-11-01",
    number: "183",
    amount: 5.95, // ważne do 18 listopada 2027
    net: 2.11 * GB,
    roaming: 7.9 * GB,
    min: "26:12",
    sms: 111,
    // operations: [],
  },
  {
    date: "2026-11-01",
    number: "938",
    amount: 10.29, // ważne do 14 sierpnia 2027
    net: 518 * MB,
    roaming: 0 * GB,
    min: 133,
    sms: 91,
    // operations: [],
  },
  {
    date: "2026-11-01",
    number: "379",
    amount: 1.37, // ważne do 24 października 2027
    net: 4.36 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
    // operations: [],
  },
  {
    date: "2026-11-01",
    number: "818",
    amount: 11.97, // ważne do 31 lipca 2027
    net: 605 * MB,
    roaming: 0 * GB,
    min: 255,
    sms: 141,
    // operations: [],
  },
  {
    date: "2026-11-01",
    number: "828",
    amount: 1.25, // ważne do 31 października 2027
    net: 1.53 * GB,
    roaming: 9.28 * GB,
    min: "95:25",
    sms: 72,
    // operations: [],
  },
  {
    date: "2026-11-01",
    number: "796",
    amount: 133.51, // stracą ważność za 3 dni
    net: 915 * MB,
    roaming: 1.71 * GB,
    min: 10,
    sms: 100,
    // operations: [{ amount: 5 }],
  },
  {
    date: "2026-11-01",
    number: "102",
    roaming: 10.3 * GB,
    net: 147.71 * GB,
  },

  {
    date: "2026-10-30",
    number: "183",
    amount: 5.95, // ważne do 18 listopada 2027
    net: 2.16 * GB,
    roaming: 11 * GB,
    min: "26:12",
    sms: 111,
    operations: [],
  },
  {
    date: "2026-10-30",
    number: "938",
    amount: 10.29, // ważne do 14 sierpnia 2027
    net: 520 * MB,
    roaming: 0 * GB,
    min: 133,
    sms: 91,
    // operations: [],
  },
  {
    date: "2026-10-30",
    number: "379",
    amount: 1.37, // ważne do 24 października 2027
    net: 4.55 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
    operations: [],
  },
  {
    date: "2026-10-30",
    number: "818",
    amount: 11.97, // ważne do 31 lipca 2027
    net: 625 * MB,
    roaming: 0 * GB,
    min: 255,
    sms: 141,
    // operations: [],
  },
  {
    date: "2026-10-30",
    number: "828",
    amount: 1.25, // ważne do 31 października 2027
    net: 1.64 * GB,
    roaming: 12.37 * GB,
    min: "96:46",
    sms: 72,
    operations: [],
  },
  {
    date: "2026-10-30",
    number: "796",
    // amount: 128.51, // tracą ważność dziś
    amount: 133.51, // traci ważność za 5 dni / konto utraciło ważność / traci ważność dziś
    net: 916 * MB,
    roaming: 1.71 * GB,
    min: 10,
    sms: 100,
    operations: [{ amount: 5 }],
  },
  {
    date: "2026-10-30",
    number: "102",
    roaming: 10.3 * GB,
    net: 147.71 * GB,
  },

  {
    date: "2026-10-25",
    number: "183",
    // amount: 4.95, // ważne do 18 października 2027
    // amount: 14.95, // ważne do 18 października 2027
    amount: 5.95, // ważne do 18 listopada 2027
    // net: 417 * MB,
    net: 2.4 * GB,
    // roaming: 7.9 * GB,
    roaming: 11 * GB,
    min: "27:04",
    sms: 111,
    operations: [
      { amount: 10 },
      {
        amount: -9,
        net: "2GB", // Pakiet 2 GB bez terminu ważności
      },
    ],
  },
  {
    date: "2026-10-25",
    number: "938",
    amount: 10.29, // ważne do 14 sierpnia 2027
    net: 531 * MB,
    roaming: 0 * GB,
    min: 133,
    sms: 91,
    // operations: [],
  },
  {
    date: "2026-10-25",
    number: "379",
    amount: 1.37, // ważne do 24 października 2027
    net: 7.33 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
    operations: [],
  },
  {
    date: "2026-10-25",
    number: "818",
    amount: 11.97, // ważne do 31 lipca 2027
    net: 807 * MB,
    roaming: 0 * GB,
    min: 255,
    sms: 141,
    // operations: [],
  },
  {
    date: "2026-10-25",
    number: "828",
    amount: 1.25, // ważne do 31 października 2027
    net: 1.89 * GB,
    roaming: 12.37 * GB,
    min: "97:52",
    sms: 72,
    operations: [],
  },
  {
    date: "2026-10-25",
    number: "796",
    // amount: 123.52, // tracą ważność dziś
    amount: 128.52, // traci ważność za 5 dni / konto utraciło ważność / traci ważność dziś
    net: 988 * MB,
    // roaming: 0 * GB,
    roaming: 1.71 * GB,
    min: 10,
    sms: 100,
    operations: [{ amount: 5 }],
  },
  {
    date: "2026-10-25",
    number: "102",
    roaming: 10.3 * GB,
    net: 149.49 * GB,
  },

  {
    date: "2026-10-20",
    number: "183",
    amount: 4.95, // ważne do 18 października 2027
    net: 795 * MB,
    roaming: 7.9 * GB,
    min: "28:45",
    sms: 111,
    // operations: [],
  },
  {
    date: "2026-10-20",
    number: "938",
    amount: 10.29, // ważne do 14 sierpnia 2027
    net: 546 * MB,
    roaming: 0 * GB,
    min: 133,
    sms: 91,
    // operations: [],
  },
  {
    date: "2026-10-20",
    number: "379",
    amount: 1.37, // ważne do 24 października 2027
    net: 8.15 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
    operations: [],
  },
  {
    date: "2026-10-20",
    number: "818",
    amount: 11.97, // ważne do 31 lipca 2027
    net: 854 * MB,
    roaming: 0 * GB,
    min: 255,
    sms: 141,
    // operations: [],
  },
  {
    date: "2026-10-20",
    number: "828",
    // amount: .25, // ważne do 31 października 2027
    // amount: 10.25, // ważne do 31 października 2027
    amount: 1.25, // ważne do 31 października 2027
    // net: 0 * MB,
    net: 2 * GB,
    // roaming: 9.28 * GB,
    roaming: 12.37 * GB,
    min: "98:16",
    sms: 72,
    operations: [
      { amount: 10 },
      {
        amount: -9,
        net: "2GB", // Pakiet 2 GB bez terminu ważności
      },
    ],
  },
  {
    date: "2026-10-20",
    number: "796",
    // amount: 139.99, // straciły ważność
    // amount: 123.52, // straciły ważność
    // amount: 128.52, // traci ważność za 5 dni / konto utraciło ważność / traci ważność dziś
    amount: 123.52, // traci ważność za 5 dni / konto utraciło ważność / traci ważność dziś
    // net: 0 * MB,
    net: 1 * GB,
    roaming: 0 * GB,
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
    date: "2026-10-20",
    number: "102",
    roaming: 10.3 * GB,
    net: 149.49 * GB,
  },

  {
    date: "2026-10-16",
    number: "183",
    amount: 4.95, // ważne do 18 października 2027
    net: 1.15 * GB,
    roaming: 11 * GB,
    min: "29:23",
    sms: 111,
    // operations: [],
  },
  {
    date: "2026-10-16",
    number: "938",
    amount: 10.29, // ważne do 14 sierpnia 2027
    net: 557 * MB,
    roaming: 0 * GB,
    min: 142,
    sms: 91,
    // operations: [],
  },
  {
    date: "2026-10-16",
    number: "379",
    amount: 1.37, // ważne do 24 października 2027
    net: 9.13 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
    operations: [],
  },
  {
    date: "2026-10-16",
    number: "818",
    amount: 11.97, // ważne do 31 lipca 2027
    net: 974 * MB,
    roaming: 0 * GB,
    min: 255,
    sms: 141,
    // operations: [],
  },
  {
    date: "2026-10-16",
    number: "828",
    amount: 2.43, // ważne do 31 października 2027
    net: 695 * MB,
    roaming: 9.28 * GB,
    min: "98:16",
    sms: 75,
    operations: [],
  },
  {
    date: "2026-10-16",
    number: "796",
    // amount: 139.99, // straciły ważność
    amount: 144.99, // traci ważność za 5 dni / konto utraciło ważność / traci ważność dziś
    net: 423 * MB,
    roaming: 1.71 * GB,
    min: 10,
    sms: 100,
    operations: [{ amount: 5 }],
  },
  {
    date: "2026-10-16",
    number: "102",
    roaming: 10.3 * GB,
    net: 150 * GB,
  },

  {
    date: "2026-10-10",
    number: "183",
    amount: 4.95, // ważne do 18 października 2027
    net: 1.42 * GB,
    roaming: 11 * GB,
    min: "29:39",
    sms: 112,
    // operations: [],
  },
  {
    date: "2026-10-10",
    number: "938",
    amount: 10.29, // ważne do 14 sierpnia 2027
    net: 571 * MB,
    roaming: 0 * GB,
    min: 142,
    sms: 91,
    // operations: [],
  },
  {
    date: "2026-10-10",
    number: "379",
    amount: 1.37, // ważne do 24 października 2027
    net: 10.16 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
    operations: [],
  },
  {
    date: "2026-10-10",
    number: "818",
    amount: 11.97, // ważne do 31 lipca 2027
    net: 1.02 * GB,
    roaming: 0 * GB,
    min: 255,
    sms: 141,
    // operations: [],
  },
  {
    date: "2026-10-10",
    number: "828",
    amount: 2.43, // ważne do 31 października 2027
    net: 937 * MB,
    roaming: 9.28 * GB,
    min: "98:43",
    sms: 75,
    operations: [],
  },
  {
    date: "2026-10-10",
    number: "796",
    // amount: 134.99, // stracą ważność dziś
    amount: 139.99, // traci ważność za 5 dni / konto utraciło ważność / traci ważność dziś
    net: 574 * MB,
    roaming: 1.71 * GB,
    min: 10,
    sms: 100,
    operations: [{ amount: 5 }],
  },
  {
    date: "2026-10-10",
    number: "102",
    roaming: 10.3 * GB,
    net: 150 * GB,
  },

  {
    date: "2026-10-05",
    number: "183",
    amount: 4.95, // ważne do 18 października 2027
    net: 1.59 * GB,
    roaming: 11 * GB,
    min: "31:02",
    sms: 112,
    // operations: [],
  },
  {
    date: "2026-10-05",
    number: "938",
    amount: 10.29, // ważne do 14 sierpnia 2027
    net: 587 * MB,
    roaming: 0 * GB,
    min: 142,
    sms: 91,
    // operations: [],
  },
  {
    date: "2026-10-05",
    number: "379",
    // amount: 1.37, // ważne do 24 września 2027
    amount: 26.37, // ważne do 6 października 2027
    net: 1.53 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
    operations: [{ amount: 25 }],
  },
  {
    date: "2026-10-05",
    number: "818",
    amount: 11.97, // ważne do 31 lipca 2027
    net: 1.17 * GB,
    roaming: 0 * GB,
    min: 255,
    sms: 141,
    // operations: [],
  },
  {
    date: "2026-10-05",
    number: "828",
    // amount: 2.43, // ważne do 30 września 2027
    // amount: 17.43, // ważne do 31 października 2027
    amount: 2.43, // ważne do 31 października 2027
    net: 1.26 * GB,
    roaming: 9.28 * GB,
    // min: "7:11",
    min: 107,
    sms: 75,
    operations: [{ amount: 15 }],
  },
  {
    date: "2026-10-05",
    number: "796",
    // amount: 129.99, // stracą ważność jutro
    amount: 134.99, // traci ważność za 5 dni / konto utraciło ważność / traci ważność dziś
    net: 718 * MB,
    roaming: 1.71 * GB,
    min: 10,
    sms: 100,
    operations: [{ amount: 5 }],
  },
  {
    date: "2026-10-05",
    number: "102",
    roaming: 10.3 * GB,
    net: 150 * GB,
  },

  {
    date: "2026-10-01",
    number: "183",
    amount: 4.95, // ważne do 18 października 2027
    net: 1.85 * GB,
    roaming: 11 * GB,
    min: "31:02",
    sms: 112,
    // operations: [],
  },
  {
    date: "2026-10-01",
    number: "938",
    amount: 10.29, // ważne do 14 sierpnia 2027
    net: 614 * MB,
    roaming: 0 * GB,
    min: 142,
    sms: 91,
    // operations: [],
  },
  {
    date: "2026-10-01",
    number: "379",
    amount: 1.37, // ważne do 24 września 2027
    net: 2.22 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
    // operations: [],
  },
  {
    date: "2026-10-01",
    number: "818",
    amount: 11.97, // ważne do 31 lipca 2027
    net: 1.23 * GB,
    roaming: 0 * GB,
    min: 255,
    sms: 141,
    // operations: [],
  },
  {
    date: "2026-10-01",
    number: "828",
    amount: 2.43, // ważne do 30 września 2027
    net: 1.65 * GB,
    roaming: 9.28 * GB,
    min: "8:51",
    sms: 75,
    // operations: [],
  },
  {
    date: "2026-10-01",
    number: "796",
    // amount: 124.99, // straciły ważność
    amount: 129.99, // traci ważność za 5 dni / konto utraciło ważność / traci ważność dziś
    // net: 913 * MB,
    net: 856 * MB,
    roaming: 1.71 * GB,
    min: 10,
    sms: 100,
    operations: [],
  },
  {
    date: "2026-10-01",
    number: "102",
    roaming: 10.3 * GB,
    net: 150 * GB,
  },

  {
    date: "2026-09-30",
    number: "183",
    amount: 4.95, // ważne do 18 października 2027
    net: 2.2 * GB,
    roaming: 11 * GB,
    min: "31:02",
    sms: 112,
    operations: [],
  },
  {
    date: "2026-09-30",
    number: "938",
    amount: 10.29, // ważne do 14 sierpnia 2027
    net: 615 * MB,
    roaming: 0 * GB,
    min: 142,
    sms: 91,
    // operations: [],
  },
  {
    date: "2026-09-30",
    number: "379",
    amount: 1.37, // ważne do 24 września 2027
    net: 2.48 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
    operations: [],
  },
  {
    date: "2026-09-30",
    number: "818",
    amount: 11.97, // ważne do 31 lipca 2027
    net: 1.26 * GB,
    roaming: 0 * GB,
    min: 255,
    sms: 141,
    // operations: [],
  },
  {
    date: "2026-09-30",
    number: "828",
    amount: 2.43, // ważne do 30 września 2027
    net: 1.83 * GB,
    roaming: 9.28 * GB,
    min: "8:51",
    sms: 75,
    operations: [],
  },
  {
    date: "2026-09-30",
    number: "796",
    amount: 124.99, // tracą ważność dziś
    net: 913 * MB,
    roaming: 1.71 * GB,
    min: 10,
    sms: 100,
    operations: [],
  },
  {
    date: "2026-09-30",
    number: "102",
    roaming: 10.3 * GB,
    net: 150 * GB,
  },

  {
    date: "2026-09-25",
    number: "183",
    // amount: 3.95, // ważne do 18 września 2027
    // amount: 13.95, // ważne do 18 października 2027
    amount: 4.95, // ważne do 18 października 2027
    // net: 466 * MB, // ?
    net: 2.45 * GB,
    roaming: 7.9 * GB,
    min: "31:02",
    sms: 112,
    operations: [
      {
        amount: -9,
        net: "2GB", // Pakiet 2 GB bez terminu ważności
      },
      { amount: 10 },
    ],
  },
  {
    date: "2026-09-25",
    number: "938",
    amount: 11.08, // ważne do 14 sierpnia 2027
    net: 643 * MB,
    roaming: 0 * GB,
    min: 149,
    sms: 91,
    // operations: [],
  },
  {
    date: "2026-09-25",
    number: "379",
    amount: 1.37, // ważne do 24 września 2027
    net: 4.84 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
    operations: [],
  },
  {
    date: "2026-09-25",
    number: "818",
    amount: 11.97, // ważne do 31 lipca 2027
    net: 1.34 * GB,
    roaming: 0 * GB,
    min: 255,
    sms: 141,
    // operations: [],
  },
  {
    date: "2026-09-25",
    number: "828",
    // amount: 1.43, // ważne do 30 września 2027
    // amount: 11.43, // ważne do 30 września 2027
    amount: 2.43, // ważne do 30 września 2027
    // net: 219 * MB, // ?
    // net: 198 * MB, // ?
    net: 2.18 * GB,
    roaming: 6.18 * GB,
    min: "8:51",
    sms: 75,
    operations: [
      {
        amount: -9,
        net: "2GB", // Pakiet 2 GB bez terminu ważności
      },
      { amount: 10 },
    ],
  },
  {
    date: "2026-09-25",
    number: "796",
    // amount: 119.99, // stracą ważność dziś
    amount: 124.99, // stracą ważność za 5 dni / traci ważność dziś / traci ważność jutro / konto utraciło ważność
    net: 1.19 * GB,
    roaming: 3.44 * GB,
    min: 10,
    sms: 100,
    operations: [{ amount: 5 }],
  },
  {
    date: "2026-09-25",
    number: "102",
    roaming: 10.3 * GB,
    net: 150 * GB,
  },

  {
    date: "2026-09-20",
    number: "183",
    amount: 3.95, // ważne do 18 września 2027
    net: 940 * MB,
    roaming: 7.9 * GB,
    min: "31:30",
    sms: 112,
    operations: [],
  },
  {
    date: "2026-09-20",
    number: "938",
    amount: 11.08, // ważne do 14 sierpnia 2027
    net: 664 * MB,
    roaming: 0 * GB,
    min: 149,
    sms: 91,
    // operations: [],
  },
  {
    date: "2026-09-20",
    number: "379",
    amount: 1.37, // ważne do 24 września 2027
    net: 7.02 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
    operations: [],
  },
  {
    date: "2026-09-20",
    number: "818",
    amount: 11.97, // ważne do 31 lipca 2027
    net: 1.47 * GB,
    roaming: 0 * GB,
    min: 255,
    sms: 141,
    // operations: [],
  },
  {
    date: "2026-09-20",
    number: "828",
    amount: 1.43, // ważne do 30 września 2027
    net: 791 * MB,
    roaming: 6.18 * GB,
    min: "8:51",
    sms: 78,
    operations: [],
  },
  {
    date: "2026-09-20",
    number: "796",
    // amount: 114.99, // stracą ważność dziś
    amount: 119.99, // stracą ważność za 5 dni / traci ważność dziś / traci ważność jutro / konto utraciło ważność
    // net: 438 * MB,
    net: 1.23 * GB,
    roaming: 3.44 * GB,
    min: 10,
    sms: 100,
    operations: [{ amount: 5 }],
  },
  {
    date: "2026-09-20",
    number: "102",
    roaming: 10.3 * GB,
    net: 150 * GB,
  },

  {
    date: "2026-09-15",
    number: "183",
    amount: 3.95, // ważne do 18 września 2027
    net: 1.22 * GB,
    roaming: 7.9 * GB,
    min: "32:22",
    sms: 112,
    operations: [],
  },
  {
    date: "2026-09-15",
    number: "938",
    amount: 11.08, // ważne do 14 sierpnia 2027
    net: 686 * MB,
    roaming: 0 * GB,
    min: 149,
    sms: 91,
    // operations: [],
  },
  {
    date: "2026-09-15",
    number: "379",
    amount: 1.37, // ważne do 24 września 2027
    net: 8.85 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
    operations: [],
  },
  {
    date: "2026-09-15",
    number: "818",
    amount: 11.97, // ważne do 31 lipca 2027
    net: 1.55 * GB,
    roaming: 0 * GB,
    min: 255,
    sms: 141,
    // operations: [],
  },
  {
    date: "2026-09-15",
    number: "828",
    amount: 1.43, // ważne do 30 września 2027
    net: 1.21 * GB,
    roaming: 6.18 * GB,
    min: "61:00", //
    sms: 78,
    operations: [],
  },
  {
    date: "2026-09-15",
    number: "796",
    // amount: 114.99, // stracą ważność dziś
    // amount: 119.99, // stracą ważność za 5 dni / traci ważność dziś / traci ważność jutro / konto utraciło ważność
    amount: 114.99, // stracą ważność za 5 dni / traci ważność dziś / traci ważność jutro / konto utraciło ważność
    // net: 438 * MB,
    net: 438 * MB,
    roaming: 1.71 * GB,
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
    date: "2026-09-15",
    number: "102",
    roaming: 10.3 * GB,
    net: 150 * GB,
  },

  {
    date: "2026-09-10",
    number: "183",
    amount: 3.95, // ważne do 18 września 2027
    net: 1.32 * GB,
    roaming: 7.9 * GB,
    min: "33:10",
    sms: 112,
    operations: [],
  },
  {
    date: "2026-09-10",
    number: "938",
    amount: 11.08, // ważne do 14 sierpnia 2027
    net: 705 * MB,
    roaming: 0 * GB,
    min: 149,
    sms: 91,
    // operations: [],
  },
  {
    date: "2026-09-10",
    number: "379",
    amount: 1.37, // ważne do 24 września 2027
    net: 10.25 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
    operations: [],
  },
  {
    date: "2026-09-10",
    number: "818",
    amount: 11.97, // ważne do 31 lipca 2027
    net: 1.62 * GB,
    roaming: 0 * GB,
    min: 255,
    sms: 141,
    // operations: [],
  },
  {
    date: "2026-09-10",
    number: "828",
    amount: 1.43, // ważne do 30 września 2027
    net: 1.96 * GB,
    roaming: 6.18 * GB,
    min: "64:28", //
    sms: 79,
    operations: [],
  },
  {
    date: "2026-09-10",
    number: "796",
    // amount: 109.99, // stracą ważność dziś
    amount: 114.99, // stracą ważność za 5 dni / traci ważność dziś / traci ważność jutro / konto utraciło ważność
    net: 595 * MB,
    roaming: 1.71 * GB,
    min: 10,
    sms: 100,
    operations: [{ amount: 5 }],
  },
  {
    date: "2026-09-10",
    number: "102",
    roaming: 10.3 * GB,
    net: 150 * GB,
  },

  {
    date: "2026-09-05",
    number: "183",
    // amount: 3.95, // ważne do 18 sierpnia 2027
    // amount: 8.95, // ważne do 18 września 2027
    amount: 3.95, // ważne do 18 września 2027
    // net: 542 * MB,
    net: 1.52 * GB,
    roaming: 6.18 * GB,
    min: "35:48",
    // sms: 12,
    sms: 112,
    operations: [
      { amount: 10 },
      {
        amount: -5,
        sms: 100, // 100 SMS-ów do innych sieci
      },
      {
        amount: -5,
        net: "1GB", // Pakiet 1 GB na 30 dni
      },
    ],
  },
  {
    date: "2026-09-05",
    number: "938",
    amount: 11.08, // ważne do 14 sierpnia 2027
    net: 731 * MB,
    roaming: 0 * GB,
    min: 150,
    sms: 95,
    // operations: [],
  },
  {
    date: "2026-09-05",
    number: "379",
    // amount: 1.37, // ważne do 24 sierpnia 2027
    amount: 26.37, // ważne do 24 września 2027
    net: 1.8 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
    operations: [{ amount: 25 }],
  },
  {
    date: "2026-09-05",
    number: "818",
    amount: 11.97, // ważne do 31 lipca 2027
    net: 1.66 * GB,
    roaming: 0 * GB,
    min: 255,
    sms: 141,
    // operations: [],
  },
  {
    date: "2026-09-05",
    number: "828",
    // amount: 0.43, // ważne do 31 sierpnia 2027
    // amount: 10.43, // ważne do 31 sierpnia 2027
    amount: 1.43, // ważne do 30 września 2027
    // net: 714 * MB,
    net: 2.69 * GB,
    roaming: 3.09 * GB,
    min: "66:30", //
    sms: 79,
    operations: [
      { amount: 10 },
      {
        amount: -9,
        net: "2GB", // Pakiet 2 GB bez terminu ważności
      },
    ],
  },
  {
    date: "2026-09-05",
    number: "796",
    // amount: 104.99, // stracą ważność jutro
    amount: 109.99, // stracą ważność za 5 dni / traci ważność dziś / traci ważność jutro / konto utraciło ważność
    net: 756 * MB,
    roaming: 3.44 * GB,
    min: 10,
    sms: 100,
    operations: [{ amount: 5 }],
  },
  {
    date: "2026-09-05",
    number: "102",
    roaming: 10.3 * GB,
    net: 150 * GB,
  },

  {
    date: "2026-09-01",
    number: "183",
    amount: 3.95, // ważne do 18 sierpnia 2027
    net: 853 * MB,
    roaming: 9.28 * GB,
    min: "36:02",
    sms: 12,
    // operations: [],
  },
  {
    date: "2026-09-01",
    number: "938",
    amount: 11.08, // ważne do 14 sierpnia 2027
    net: 742 * MB,
    roaming: 0 * GB,
    min: 154,
    sms: 95,
    // operations: [],
  },
  {
    date: "2026-09-01",
    number: "379",
    amount: 1.37, // ważne do 24 sierpnia 2027
    net: 2.47 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
    // operations: [],
  },
  {
    date: "2026-09-01",
    number: "818",
    amount: 11.97, // ważne do 31 lipca 2027
    net: 1.73 * GB,
    roaming: 3.09 * GB,
    min: 255,
    sms: 141,
    // operations: [],
  },
  {
    date: "2026-09-01",
    number: "828",
    amount: 0.43, // ważne do 31 sierpnia 2027
    net: 1.16 * GB,
    roaming: 3.09 * GB,
    min: "67:06", //
    sms: 79,
    // operations: [],
  },
  {
    date: "2026-09-01",
    number: "796",
    // amount: 99.99, // konto utraciło ważność
    amount: 104.99, // traci ważność za 5 dni / traci ważność dziś / traci ważność jutro / konto utraciło ważność
    net: 884 * MB,
    roaming: 3.44 * GB,
    min: 10,
    sms: 100,
    operations: [{ amount: 5 }],
  },
  {
    date: "2026-09-01",
    number: "102",
    roaming: 10.3 * GB,
    net: 150 * GB,
  },

  {
    date: "2026-08-30",
    number: "183",
    amount: 3.95, // ważne do 18 sierpnia 2027
    net: 869 * MB,
    roaming: 9.28 * GB,
    min: "36:02",
    sms: 12,
    operations: [],
  },
  {
    date: "2026-08-30",
    number: "938",
    amount: 11.08, // ważne do 14 sierpnia 2027
    net: 778 * MB,
    roaming: 0 * GB,
    min: 154,
    sms: 96,
    operations: [],
  },
  {
    date: "2026-08-30",
    number: "379",
    amount: 1.37, // ważne do 24 sierpnia 2027
    net: 3.76 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
    operations: [],
  },
  {
    date: "2026-08-30",
    number: "818",
    amount: 11.97, // ważne do 31 lipca 2027
    net: 1.76 * GB,
    roaming: 3.09 * GB,
    min: 255,
    sms: 141,
    // operations: [],
  },
  {
    date: "2026-08-30",
    number: "828",
    amount: 0.43, // ważne do 31 sierpnia 2027
    net: 1.25 * GB,
    roaming: 3.09 * GB,
    min: "67:06", //
    sms: 79,
    operations: [],
  },
  {
    date: "2026-08-30",
    number: "796",
    amount: 99.99, // traci ważność dziś / traci ważność jutro / konto utraciło ważność / traci ważność dziś
    net: 894 * MB,
    roaming: 3.44 * GB,
    min: 10,
    sms: 100,
    operations: [],
  },
  {
    date: "2026-08-30",
    number: "102",
    roaming: 10.3 * GB,
    net: 150 * GB,
  },

  {
    date: "2026-08-28",
    number: "796",
    // amount: 104.99, // traci ważność dziś / traci ważność jutro / konto utraciło ważność / traci ważność dziś
    amount: 99.99, // traci ważność za 5 dni
    // net: 0 * MB,
    net: 1023 * MB,
    // roaming: 1.71 * GB,
    roaming: 3.44 * GB,
    min: 10,
    sms: 100,
    operations: [
      // { amount: 5 },
      {
        amount: -5,
        net: "1GB", // Pakiet 1 GB na 30 dni
      },
    ],
  },

  {
    date: "2026-08-25",
    number: "183",
    amount: 3.95, // ważne do 18 sierpnia 2027
    net: 1.02 * GB,
    roaming: 9.28 * GB,
    min: "36:43",
    sms: 15,
    operations: [],
  },
  {
    date: "2026-08-25",
    number: "938",
    amount: 11.08, // ważne do 14 sierpnia 2027
    net: 791 * MB,
    roaming: 0 * GB,
    min: 155,
    sms: 96,
    operations: [],
  },
  {
    date: "2026-08-25",
    number: "379",
    amount: 1.37, // ważne do 24 sierpnia 2027
    net: 5.28 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
    operations: [],
  },
  {
    date: "2026-08-25",
    number: "818",
    amount: 11.97, // ważne do 31 lipca 2027
    net: 1.79 * GB,
    roaming: 3.09 * GB,
    min: 255,
    sms: 141,
    // operations: [],
  },
  {
    date: "2026-08-25",
    number: "828",
    amount: 0.43, // ważne do 31 sierpnia 2027
    net: 1.71 * GB,
    roaming: 3.09 * GB,
    min: "71:01", //
    sms: 83,
    operations: [],
  },
  {
    date: "2026-08-25",
    number: "796",
    // amount: 99.99, // traci ważność dziś / traci ważność jutro / konto utraciło ważność / traci ważność dziś
    amount: 104.99, // traci ważność za 5 dni
    net: 258 * MB,
    roaming: 1.71 * GB,
    min: 10,
    sms: 100,
    operations: [{ amount: 5 }],
  },
  {
    date: "2026-08-25",
    number: "102",
    roaming: 10.3 * GB,
    net: 150 * GB,
  },

  {
    date: "2026-08-20",
    number: "183",
    amount: 3.95, // ważne do 18 sierpnia 2027
    net: 1.28 * GB,
    roaming: 9.28 * GB,
    min: "37:12",
    sms: 15,
    operations: [],
  },
  {
    date: "2026-08-20",
    number: "938",
    amount: 11.08, // ważne do 14 sierpnia 2027
    net: 803 * MB,
    roaming: 0 * GB,
    min: 155,
    sms: 96,
    operations: [],
  },
  {
    date: "2026-08-20",
    number: "379",
    amount: 1.37, // ważne do 24 sierpnia 2027
    net: 6.93 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
    operations: [],
  },
  {
    date: "2026-08-20",
    number: "818",
    amount: 11.97, // ważne do 31 lipca 2027
    net: 1.86 * GB,
    roaming: 3.09 * GB,
    min: 255,
    sms: 141,
    // operations: [],
  },
  {
    date: "2026-08-20",
    number: "828",
    amount: 1.22, // ważne do 31 sierpnia 2027
    net: 2 * GB,
    roaming: 3.09 * GB,
    min: "80:58", //
    sms: 89,
    operations: [],
  },
  {
    date: "2026-08-20",
    number: "796",
    // amount: 94.99, // traci ważność dziś / traci ważność jutro / konto utraciło ważność / traci ważność dziś
    amount: 99.99, // traci ważność za 5 dni
    net: 571 * MB,
    roaming: 1.71 * GB,
    min: 10,
    sms: 100,
    operations: [{ amount: 5 }],
  },
  {
    date: "2026-08-20",
    number: "102",
    roaming: 10.3 * GB,
    net: 150 * GB,
  },

  {
    date: "2026-08-15",
    number: "183",
    amount: 3.95, // ważne do 18 sierpnia 2027
    net: 1.54 * GB,
    roaming: 9.28 * GB,
    min: "37:12",
    sms: 16,
    operations: [],
  },
  {
    date: "2026-08-15",
    number: "938",
    amount: 11.08, // ważne do 14 sierpnia 2027
    net: 836 * MB,
    roaming: 0 * GB,
    min: 155,
    sms: 96,
    operations: [],
  },
  {
    date: "2026-08-15",
    number: "379",
    amount: 1.37, // ważne do 24 sierpnia 2027
    net: 8.39 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
    operations: [],
  },
  {
    date: "2026-08-15",
    number: "818",
    amount: 11.97, // ważne do 31 lipca 2027
    net: 1.94 * GB,
    roaming: 3.09 * GB,
    min: 255,
    sms: 141,
    // operations: [],
  },
  {
    date: "2026-08-15",
    number: "828",
    amount: 2.01, // ważne do 31 sierpnia 2027
    net: 2.14 * GB,
    roaming: 6.18 * GB,
    min: "80:58", //
    sms: 90,
    operations: [],
  },
  {
    date: "2026-08-15",
    number: "796",
    // amount: 89.99, // traci ważność dziś / traci ważność jutro / konto utraciło ważność / traci ważność dziś
    amount: 94.99, // traci ważność za 5 dni
    net: 810 * MB,
    roaming: 1.71 * GB,
    min: 10,
    sms: 100,
    operations: [{ amount: 5 }],
  },
  {
    date: "2026-08-15",
    number: "102",
    roaming: 10.3 * GB,
    net: 150 * GB,
  },

  {
    date: "2026-08-10",
    number: "183",
    amount: 3.95, // ważne do 18 sierpnia 2027
    net: 2.13 * GB,
    roaming: 9.28 * GB,
    min: "51:59",
    sms: 20,
    operations: [],
  },
  {
    date: "2026-08-10",
    number: "938",
    amount: 11.08, // ważne do 14 sierpnia 2027
    net: 856 * MB,
    roaming: 0 * GB,
    min: 155,
    sms: 96,
    operations: [],
  },
  {
    date: "2026-08-10",
    number: "379",
    amount: 1.37, // ważne do 24 sierpnia 2027
    net: 10.28 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
    operations: [],
  },
  {
    date: "2026-08-10",
    number: "818",
    amount: 11.97, // ważne do 31 lipca 2027
    net: 1.97 * GB,
    roaming: 3.09 * GB,
    min: 255,
    sms: 141,
    // operations: [],
  },
  {
    date: "2026-08-10",
    number: "828",
    amount: 2.01, // ważne do 31 sierpnia 2027
    net: 2.32 * GB,
    roaming: 6.18 * GB,
    min: "80:58", //
    sms: 98,
    operations: [],
  },
  {
    date: "2026-08-10",
    number: "796",
    // amount: 89.99, // traci ważność dziś
    // amount: 84.99, // traci ważność dziś
    amount: 89.99, // traci ważność za 5 dni / traci ważność jutro / konto utraciło ważność / traci ważność dziś
    // net: 222 * MB, // traci ważność za 3 dni
    net: 1.21 * GB,
    // roaming: 1.71 * GB,
    roaming: 3.44 * GB,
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
    date: "2026-08-10",
    number: "102",
    roaming: 10.3 * GB,
    net: 150 * GB,
  },

  {
    date: "2026-08-05",
    number: "183",
    amount: 3.95, // ważne do 18 sierpnia 2027
    net: 2.2 * GB,
    roaming: 9.28 * GB,
    min: "51:59",
    sms: 20,
    operations: [],
  },
  {
    date: "2026-08-05",
    number: "938",
    // amount: 6.08, // ważne do 14 lipca 2027
    amount: 11.08, // ważne do 14 sierpnia 2027
    net: 879 * MB,
    roaming: 0 * GB,
    min: 155,
    sms: 97,
    operations: [{ amount: 5 }],
  },
  {
    date: "2026-08-05",
    number: "379",
    // amount: 1.37, // ważne do 24 lipca 2027
    amount: 26.37, // ważne do 24 sierpnia 2027
    net: 2.79 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
    operations: [{ amount: 25 }],
  },
  {
    date: "2026-08-05",
    number: "818",
    amount: 11.97, // ważne do 31 lipca 2027
    net: 2.02 * GB,
    roaming: 3.09 * GB,
    min: 255,
    sms: 141,
    // operations: [],
  },
  {
    date: "2026-08-05",
    number: "828",
    amount: 2.01, // ważne do 31 sierpnia 2027
    net: 2.4 * GB,
    roaming: 6.18 * GB,
    min: "82:35", //
    sms: 99,
    operations: [],
  },
  {
    date: "2026-08-05",
    number: "796",
    // amount: 84.99, // traci ważność jutro / konto utraciło ważność / traci ważność dziś / traci ważność za 5 dni
    amount: 89.99, // traci ważność za 5 dni / traci ważność jutro / konto utraciło ważność / traci ważność dziś
    net: 448 * MB,
    roaming: 1.71 * GB,
    min: 10,
    sms: 100,
    operations: [{ amount: 5 }],
  },
  {
    date: "2026-08-05",
    number: "102",
    roaming: 10.3 * GB,
    net: 150 * GB,
  },

  {
    date: "2026-08-01",
    number: "183",
    // amount: 2.95, // ważne do 18 sierpnia 2027
    // amount: 12.95, // ważne do 18 sierpnia 2027
    amount: 3.95, // ważne do 18 sierpnia 2027
    // net: 505 * MB,
    // net: 380 * MB,
    net: 2.37 * GB,
    roaming: 6.18 * GB,
    min: "52:10",
    sms: 20,
    operations: [
      {
        amount: -9,
        net: "2GB", // Pakiet 2 GB bez terminu ważności
      },
      { amount: 10 },
    ],
  },
  {
    date: "2026-08-01",
    number: "938",
    amount: 6.08, // ważne do 14 lipca 2027
    // net: 890 * MB,
    net: 889 * MB,
    roaming: 0 * GB,
    min: 155,
    sms: 97,
    // operations: [],
  },
  {
    date: "2026-08-01",
    number: "379",
    amount: 1.37, // ważne do 24 lipca 2027
    // net: 4.2 * GB,
    net: 3.59 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
    // operations: [],
  },
  {
    date: "2026-08-01",
    number: "818",
    amount: 11.97, // ważne do 31 lipca 2027
    // net: 2.04 * GB,
    net: 2.03 * GB,
    roaming: 3.09 * GB,
    min: 255,
    sms: 141,
    // operations: [],
  },
  {
    date: "2026-08-01",
    number: "828",
    // amount: 1.01, // ważne do 31 lipca 2027
    // amount: 11.01, // ważne do 31 sierpnia 2027
    amount: 2.01, // ważne do 31 sierpnia 2027
    // net: 636 * MB,
    // net: 492 * MB,
    net: 2.48 * GB,
    // roaming: 6.53 * GB,
    roaming: 9.62 * GB,
    min: "82:54", //
    sms: 99,
    operations: [
      {
        amount: -9,
        net: "2GB", // Pakiet 2 GB bez terminu ważności
      },
      { amount: 10 },
    ],
  },
  {
    date: "2026-08-01",
    number: "796",
    // amount: 79.99, // konto utraciło ważność / traci ważność dziś / traci ważność za 5 dni
    amount: 84.99, // traci ważność za 5 dni
    // net: 598 * MB,
    net: 594 * MB,
    roaming: 1.71 * GB,
    min: 10,
    sms: 100,
    operations: [{ amount: 5 }],
  },
  {
    date: "2026-08-01",
    number: "102",
    roaming: 10.3 * GB,
    net: 150 * GB,
  },

  {
    date: "2026-07-30",
    number: "183",
    amount: 2.95, // ważne do 18 sierpnia 2027
    net: 681 * MB,
    roaming: 6.18 * GB,
    min: "52:10",
    sms: 20,
    operations: [],
  },
  {
    date: "2026-07-30",
    number: "938",
    amount: 6.08, // ważne do 14 lipca 2027
    net: 896 * MB,
    roaming: 0 * GB,
    min: 155,
    sms: 97,
    operations: [],
  },
  {
    date: "2026-07-30",
    number: "379",
    amount: 1.37, // ważne do 24 lipca 2027
    net: 4.62 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
    operations: [],
  },
  {
    date: "2026-07-30",
    number: "818",
    amount: 11.97, // ważne do 31 lipca 2027
    net: 2.09 * GB,
    roaming: 3.09 * GB,
    min: 255,
    sms: 141,
    operations: [],
  },
  {
    date: "2026-07-30",
    number: "828",
    amount: 1.01, // ważne do 31 lipca 2027
    net: 810 * MB,
    roaming: 6.48 * GB,
    min: "82:54", //
    sms: 99,
    operations: [],
  },
  {
    date: "2026-07-30",
    number: "796",
    // amount: 74.99, // konto utraciło ważność / traci ważność dziś / traci ważność za 5 dni
    amount: 79.99, // traci ważność jutro
    net: 613 * MB,
    roaming: 1.71 * GB,
    min: 10,
    sms: 100,
    operations: [],
  },
  {
    date: "2026-07-30",
    number: "102",
    roaming: 10.3 * GB,
    net: 150 * GB,
  },

  {
    date: "2026-07-26",
    number: "183",
    amount: 2.95, // ważne do 18 lipca 2027
    net: 1.38 * GB,
    roaming: 6.18 * GB,
    min: "52:10",
    sms: 20,
    operations: [],
  },
  {
    date: "2026-07-26",
    number: "938",
    amount: 6.08, // ważne do 14 lipca 2027
    net: 902 * MB,
    roaming: 0 * GB,
    min: 158,
    sms: 97,
    operations: [],
  },
  {
    date: "2026-07-26",
    number: "379",
    amount: 1.37, // ważne do 24 lipca 2027
    net: 6.46 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
    operations: [],
  },
  {
    date: "2026-07-26",
    number: "818",
    amount: 11.97, // ważne do 31 lipca 2027
    net: 2.25 * GB,
    roaming: 3.09 * GB,
    min: 255,
    sms: 141,
    operations: [],
  },
  {
    date: "2026-07-26",
    number: "828",
    amount: 1.01, // ważne do 31 lipca 2027
    net: 1.32 * GB,
    roaming: 6.48 * GB,
    min: "82:54", //
    sms: 104,
    operations: [],
  },
  {
    date: "2026-07-26",
    number: "796",
    // amount: 74.99, // konto utraciło ważność / traci ważność dziś / traci ważność za 5 dni
    amount: 79.99, // traci ważność za 5 dni
    net: 682 * MB,
    roaming: 1.71 * GB,
    min: 10,
    sms: 100,
    operations: [{ amount: 5 }],
  },
  {
    date: "2026-07-26",
    number: "102",
    roaming: 10.3 * GB,
    net: 150 * GB,
  },

  {
    date: "2026-07-20",
    number: "183",
    amount: 2.95, // ważne do 18 lipca 2027
    net: 2.01 * GB,
    roaming: 9.28 * GB,
    min: "56:04",
    sms: 20,
    operations: [],
  },
  {
    date: "2026-07-20",
    number: "938",
    amount: 6.08, // ważne do 14 lipca 2027
    net: 917 * MB,
    roaming: 0 * GB,
    min: 158,
    sms: 97,
    operations: [],
  },
  {
    date: "2026-07-20",
    number: "379",
    amount: 1.37, // ważne do 24 lipca 2027
    net: 7.86 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
    operations: [],
  },
  {
    date: "2026-07-20",
    number: "818",
    amount: 11.97, // ważne do 31 lipca 2027
    net: 2.26 * GB,
    roaming: 3.09 * GB,
    min: 255,
    sms: 141,
    operations: [],
  },
  {
    date: "2026-07-20",
    number: "828",
    amount: 1.01, // ważne do 31 lipca 2027
    net: 1.72 * GB,
    roaming: 6.48 * GB,
    min: "82:54", //
    sms: 105,
    operations: [],
  },
  {
    date: "2026-07-20",
    number: "796",
    // amount: 69.99, // konto utraciło ważność / traci ważność dziś / traci ważność za 5 dni
    amount: 74.99, // traci ważność za 5 dni
    net: 809 * MB,
    roaming: 1.71 * GB,
    min: 10,
    sms: 100,
    operations: [{ amount: 5 }],
  },
  {
    date: "2026-07-20",
    number: "102",
    roaming: 10.3 * GB,
    net: 150 * GB,
  },

  {
    date: "2026-07-19",
    number: "183",
    // amount: 11.95, // ważne do 18 lipca 2027
    amount: 2.95, // ważne do 18 lipca 2027
    // net: 296 * MB,
    net: 2.29 * GB,
    // roaming: 6.18 * GB,
    roaming: 9.28 * GB,
    min: "56:04",
    sms: 23,
    operations: [
      {
        amount: -9,
        net: "2GB", // Pakiet 2 GB bez terminu ważności
      },
    ],
  },
  {
    date: "2026-07-19",
    number: "828",
    amount: 1.01, // ważne do 31 lipca 2027
    net: 1.84 * GB,
    roaming: 6.48 * GB,
    min: "82:54", //
    sms: 105,
    operations: [],
  },
  {
    date: "2026-07-19",
    number: "796",
    amount: 69.99, // traci ważność dziś
    net: 829 * MB,
    roaming: 1.71 * GB,
    min: 10,
    sms: 100,
    operations: [],
  },

  {
    date: "2026-07-17",
    number: "828",
    // amount: 1.01, // ważne do 31 lipca 2027
    // amount: 6.01, // ważne do 31 lipca 2027
    amount: 1.01, // ważne do 31 lipca 2027
    net: 1.87 * GB,
    roaming: 6.48 * GB,
    min: "85:42", //
    // sms: 7,
    sms: 107,
    operations: [
      {
        amount: -5,
        sms: 100, // 100 SMS-ów do innych sieci
      },
      { amount: 5 },
    ],
  },
  {
    date: "2026-07-17",
    number: "796",
    amount: 69.99, // traci ważność za 2 dni
    net: 855 * MB,
    roaming: 1.71 * GB,
    min: 10,
    sms: 100,
    operations: [],
  },

  {
    date: "2026-07-15",
    number: "183",
    amount: 11.95, // ważne do 18 lipca 2027
    net: 708 * MB,
    roaming: 6.18 * GB,
    min: "59:36",
    sms: 32,
    operations: [],
  },
  {
    date: "2026-07-15",
    number: "938",
    amount: 6.08, // ważne do 14 lipca 2027
    net: 956 * MB,
    roaming: 0 * GB,
    min: 158,
    sms: 97,
    operations: [],
  },
  {
    date: "2026-07-15",
    number: "379",
    amount: 1.37, // ważne do 24 lipca 2027
    net: 9.4 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
    operations: [],
  },
  {
    date: "2026-07-15",
    number: "818",
    amount: 11.97, // ważne do 31 lipca 2027
    net: 2.27 * GB,
    roaming: 3.09 * GB,
    min: 255,
    sms: 141,
    operations: [],
  },
  {
    date: "2026-07-15",
    number: "828",
    amount: 1.01, // ważne do 31 lipca 2027
    net: 2.39 * GB,
    roaming: 6.51 * GB,
    min: "85:43", //
    sms: 16,
    operations: [],
  },
  {
    date: "2026-07-15",
    number: "796",
    amount: 69.99, // traci ważność za 4 dni
    net: 903 * MB,
    roaming: 1.71 * GB,
    min: 10,
    sms: 100,
    operations: [],
  },
  {
    date: "2026-07-15",
    number: "102",
    roaming: 10.3 * GB,
    net: 150 * GB,
  },

  {
    date: "2026-07-14",
    number: "796",
    // amount: 70, // konto utraciło ważność / traci ważność dziś / traci ważność za 5 dni
    // amount: 75, // traci ważność za 5 dni
    amount: 69.99, // traci ważność za 5 dni
    net: 1023 * MB,
    roaming: 0 * GB,
    min: 10,
    sms: 100,
    operations: [
      {
        amount: -5,
        net: "1GB", // Pakiet 1 GB na 30 dni
      },
      { amount: 5 },
    ],
  },

  {
    date: "2026-07-10",
    number: "183",
    amount: 11.95, // ważne do 18 lipca 2027
    net: 1.27 * GB,
    roaming: 6.18 * GB,
    min: "68:33",
    sms: 32,
    operations: [],
  },
  {
    date: "2026-07-10",
    number: "938",
    amount: 6.08, // ważne do 14 lipca 2027
    net: 973 * MB,
    roaming: 0 * GB,
    min: 159,
    sms: 97,
    operations: [],
  },
  {
    date: "2026-07-10",
    number: "379",
    amount: 1.37, // ważne do 24 lipca 2027
    net: 10.34 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
    operations: [],
  },
  {
    date: "2026-07-10",
    number: "818",
    amount: 11.97, // ważne do 31 lipca 2027
    net: 2.37 * GB,
    roaming: 3.09 * GB,
    min: 255,
    sms: 141,
    operations: [],
  },
  {
    date: "2026-07-10",
    number: "828",
    amount: 1.01, // ważne do 31 lipca 2027
    net: 3.91 * GB,
    roaming: 6.53 * GB,
    min: "86:08", //
    sms: 28,
    operations: [
      {
        amount: -10,
        net: "4GB", // Pakiet 4 GB na 30 dni
      },
      { amount: 10 },
    ],
  },
  {
    date: "2026-07-10",
    number: "796",
    amount: 70, // konto utraciło ważność / traci ważność dziś / traci ważność za 5 dni
    net: 0 * GB,
    roaming: 0 * GB,
    min: 10,
    sms: 100,
    // operations: [],
  },
  {
    date: "2026-07-10",
    number: "102",
    roaming: 10.3 * GB,
    net: 150 * GB,
  },

  {
    date: "2026-07-05",
    number: "183",
    // amount: 1.95, // ważne do 18 czerwca 2027
    amount: 11.95, // ważne do 18 lipca 2027
    net: 1.37 * GB,
    roaming: 6.18 * GB,
    min: "69:30",
    sms: 32,
    operations: [{ amount: 10 }],
  },
  {
    date: "2026-07-05",
    number: "938",
    // amount: 1.08, // ważne do 14 czerwca 2027
    amount: 6.08, // ważne do 14 lipca 2027
    net: 985 * MB,
    roaming: 0 * GB,
    min: 166,
    sms: 97,
    operations: [{ amount: 5 }],
  },
  {
    date: "2026-07-05",
    number: "379",
    // amount: 1.37, // ważne do 24 czerwca 2027
    amount: 26.37, // ważne do 6 lipca 2027
    net: 1.18 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
    operations: [{ amount: 25 }],
  },
  {
    date: "2026-07-05",
    number: "818",
    // amount: 6.97, // ważne do 30 czerwca 2027
    amount: 11.97, // ważne do 31 lipca 2027
    net: 2.37 * GB,
    roaming: 4.81 * GB,
    min: 255,
    sms: 141,
    operations: [{ amount: 5 }],
  },
  {
    date: "2026-07-05",
    number: "828",
    // amount: 1.01, // ważne do 31 maja 2027
    // amount: 11.01, // ważne do 31 lipca 2027
    amount: 1.01, // ważne do 31 lipca 2027
    // net: 857 * MB,
    net: 4.82 * GB,
    roaming: 9.62 * GB,
    min: "88:40", //
    sms: 28,
    operations: [
      {
        amount: -10,
        net: "4GB", // Pakiet 4 GB na 30 dni
      },
      { amount: 10 },
    ],
  },
  {
    date: "2026-07-05",
    number: "796",
    amount: 70, // konto utraciło ważność / traci ważność dziś / traci ważność za 5 dni
    net: 0 * GB,
    roaming: 0 * GB,
    min: 10,
    sms: 100,
    // operations: [],
  },
  {
    date: "2026-07-05",
    number: "102",
    roaming: 10.3 * GB,
    net: 150 * GB,
  },

  {
    date: "2026-07-01",
    number: "183",
    amount: 1.95, // ważne do 18 czerwca 2027
    net: 1.59 * GB,
    roaming: 6.18 * GB,
    min: "70:53",
    sms: 32,
    // operations: [],
  },
  {
    date: "2026-07-01",
    number: "938",
    amount: 1.08, // ważne do 14 czerwca 2027
    net: 991 * MB,
    roaming: 0 * GB,
    min: 166,
    sms: 97,
    // operations: [],
  },
  {
    date: "2026-07-01",
    number: "379",
    amount: 1.37, // ważne do 24 czerwca 2027
    net: 1.7 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
    // operations: [],
  },
  {
    date: "2026-07-01",
    number: "818",
    amount: 6.97, // ważne do 30 czerwca 2027
    net: 2.4 * GB,
    roaming: 4.81 * GB,
    min: 255,
    sms: 141,
    // operations: [],
  },
  {
    date: "2026-07-01",
    number: "828",
    amount: 1.01, // ważne do 31 maja 2027
    net: 1016 * MB,
    roaming: 6.18 * GB,
    min: "88:40", //
    sms: 28,
    // operations: [],
  },
  {
    date: "2026-07-01",
    number: "796",
    amount: 70, // konto utraciło ważność / traci ważność dziś / traci ważność za 5 dni
    net: 0 * GB,
    roaming: 0 * GB,
    min: 10,
    sms: 100,
    // operations: [],
  },
  {
    date: "2026-07-01",
    number: "102",
    roaming: 10.3 * GB,
    net: 150 * GB,
  },

  {
    date: "2026-06-30",
    number: "183",
    amount: 1.95, // ważne do 18 czerwca 2027
    net: 1.61 * GB,
    roaming: 6.18 * GB,
    min: "70:53",
    sms: 32,
    operations: [],
  },
  {
    date: "2026-06-30",
    number: "938",
    amount: 1.08, // ważne do 14 czerwca 2027
    net: 992 * MB,
    roaming: 0 * GB,
    min: 166,
    sms: 99,
    operations: [],
  },
  {
    date: "2026-06-30",
    number: "379",
    amount: 1.37, // ważne do 24 czerwca 2027
    net: 1.91 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
    operations: [],
  },
  {
    date: "2026-06-30",
    number: "818",
    amount: 6.97, // ważne do 30 czerwca 2027
    net: 2.41 * GB,
    roaming: 4.81 * GB,
    min: 255,
    sms: 141,
    operations: [],
  },
  {
    date: "2026-06-30",
    number: "828",
    amount: 1.01, // ważne do 31 maja 2027
    net: 1 * GB,
    roaming: 6.18 * GB,
    min: "88:45", //
    sms: 28,
    operations: [],
  },
  {
    date: "2026-06-30",
    number: "796",
    amount: 70, // konto utraciło ważność / traci ważność dziś / traci ważność za 5 dni
    net: 0 * GB,
    roaming: 0 * GB,
    min: 10,
    sms: 100,
    operations: [],
  },
  {
    date: "2026-06-30",
    number: "102",
    roaming: 10.3 * GB,
    net: 150 * GB,
  },

  {
    date: "2026-06-25",
    number: "183",
    amount: 1.95, // ważne do 18 czerwca 2027
    net: 1.75 * GB,
    roaming: 6.18 * GB,
    min: "70:53",
    sms: 32,
    operations: [],
  },
  {
    date: "2026-06-25",
    number: "938",
    amount: 1.08, // ważne do 14 czerwca 2027
    net: 1016 * MB,
    roaming: 0 * GB,
    min: 166,
    sms: 99,
    operations: [],
  },
  {
    date: "2026-06-25",
    number: "379",
    amount: 1.37, // ważne do 24 czerwca 2027
    net: 4.37 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
    operations: [],
  },
  {
    date: "2026-06-25",
    number: "818",
    amount: 6.97, // ważne do 30 czerwca 2027
    net: 2.42 * GB,
    roaming: 4.81 * GB,
    min: 255,
    sms: 141,
    operations: [],
  },
  {
    date: "2026-06-25",
    number: "828",
    amount: 1.01, // ważne do 31 maja 2027
    net: 3.39 * GB,
    roaming: 9.62 * GB,
    min: "88:45", //
    sms: 30,
    operations: [],
  },
  {
    date: "2026-06-25",
    number: "796",
    amount: 70, // konto utraciło ważność / traci ważność dziś / traci ważność za 5 dni
    net: 0 * GB,
    roaming: 0 * GB,
    min: 10,
    sms: 100,
    operations: [],
  },
  {
    date: "2026-06-25",
    number: "102",
    roaming: 10.3 * GB,
    net: 150 * GB,
  },

  {
    date: "2026-06-20",
    number: "183",
    amount: 1.95, // ważne do 18 czerwca 2027
    net: 2.25 * GB,
    roaming: 6.18 * GB,
    min: "77:03",
    sms: 32,
    operations: [],
  },
  {
    date: "2026-06-20",
    number: "938",
    amount: 1.08, // ważne do 14 czerwca 2027
    net: 1 * GB,
    roaming: 0 * GB,
    min: 166,
    sms: 101,
    operations: [],
  },
  {
    date: "2026-06-20",
    number: "379",
    amount: 1.37, // ważne do 24 czerwca 2027
    net: 6.35 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
    operations: [],
  },
  {
    date: "2026-06-20",
    number: "818",
    amount: 6.97, // ważne do 30 czerwca 2027
    net: 2.5 * GB,
    roaming: 4.81 * GB,
    min: 255,
    sms: 141,
    operations: [],
  },
  {
    date: "2026-06-20",
    number: "828",
    amount: 1.01, // ważne do 31 maja 2027
    net: 4.01 * GB,
    roaming: 9.62 * GB,
    min: "89:40", //
    sms: 31,
    operations: [],
  },
  {
    date: "2026-06-20",
    number: "796",
    amount: 70, // konto utraciło ważność / traci ważność dziś / traci ważność za 5 dni
    net: 0 * GB,
    roaming: 0 * GB,
    min: 10,
    sms: 100,
    operations: [],
  },
  {
    date: "2026-06-20",
    number: "102",
    roaming: 10.3 * GB,
    net: 150 * GB,
  },

  {
    date: "2026-06-15",
    number: "183",
    amount: 1.95, // ważne do 18 czerwca 2027
    net: 2.38 * GB,
    roaming: 6.18 * GB,
    min: "77:35",
    sms: 36,
    operations: [],
  },
  {
    date: "2026-06-15",
    number: "938",
    amount: 1.08, // ważne do 14 czerwca 2027
    net: 1.04 * GB,
    roaming: 0 * GB,
    min: 166,
    sms: 101,
    operations: [],
  },
  {
    date: "2026-06-15",
    number: "379",
    amount: 1.37, // ważne do 24 czerwca 2027
    net: 8.46 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
    operations: [],
  },
  {
    date: "2026-06-15",
    number: "818",
    amount: 6.97, // ważne do 30 czerwca 2027
    net: 2.61 * GB,
    roaming: 4.81 * GB,
    min: 255,
    sms: 141,
    operations: [],
  },
  {
    date: "2026-06-15",
    number: "828",
    amount: 1.01, // ważne do 31 maja 2027
    net: 4.35 * GB,
    roaming: 9.62 * GB,
    min: "91:17", //
    sms: 32,
    operations: [],
  },
  {
    date: "2026-06-15",
    number: "796",
    amount: 70, // konto utraciło ważność / traci ważność dziś / traci ważność za 5 dni
    net: 0 * GB,
    roaming: 0 * GB,
    min: 10,
    sms: 100,
    operations: [],
  },
  {
    date: "2026-06-15",
    number: "102",
    roaming: 10.3 * GB,
    net: 150 * GB,
  },

  {
    date: "2026-06-10",
    number: "183",
    amount: 1.95, // ważne do 18 czerwca 2027
    net: 2.66 * GB,
    roaming: 6.18 * GB,
    min: "85:04",
    sms: 42,
    operations: [],
  },
  {
    date: "2026-06-10",
    number: "938",
    amount: 1.08, // ważne do 14 czerwca 2027
    net: 1.05 * GB,
    roaming: 0 * GB,
    min: 166,
    sms: 101,
    operations: [],
  },
  {
    date: "2026-06-10",
    number: "379",
    amount: 1.37, // ważne do 24 czerwca 2027
    net: 10.23 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
    operations: [],
  },
  {
    date: "2026-06-10",
    number: "818",
    amount: 6.97, // ważne do 30 czerwca 2027
    net: 2.78 * GB,
    roaming: 4.81 * GB,
    min: 255,
    sms: 141,
    operations: [],
  },
  {
    date: "2026-06-10",
    number: "828",
    amount: 1.01, // ważne do 31 maja 2027
    net: 4.68 * GB,
    roaming: 9.62 * GB,
    min: "93:19", //
    sms: 39,
    operations: [],
  },
  {
    date: "2026-06-10",
    number: "796",
    amount: 70, // konto utraciło ważność / traci ważność dziś / traci ważność za 5 dni
    net: 0 * GB,
    roaming: 0 * GB,
    min: 10,
    sms: 100,
    operations: [],
  },
  {
    date: "2026-06-10",
    number: "102",
    roaming: 10.3 * GB,
    net: 150 * GB,
  },

  {
    date: "2026-06-09",
    number: "379",
    amount: 26.37, // ważne do 24 czerwca 2027
    net: 481 * MB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
    operations: [],
  },
  {
    date: "2026-06-09",
    number: "818",
    // amount: 1.97, // ważne do 30 czerwca 2027
    amount: 6.97, // ważne do 30 czerwca 2027
    net: 2.78 * GB,
    roaming: 4.81 * GB,
    min: 255,
    sms: 141,
    operations: [{ amount: 5 }],
  },

  {
    date: "2026-06-05",
    number: "183",
    // amount: 5.95, // ważne do 18 maja 2027
    // amount: 10.95, // ważne do 18 czerwca 2027
    amount: 1.95, // ważne do 18 czerwca 2027
    // net: 829 * MB,
    net: 2.8 * GB,
    // roaming: 3.09 * GB,
    roaming: 6.18 * GB,
    min: "93:28",
    sms: 55,
    operations: [
      {
        amount: -9,
        net: "2GB", // Pakiet 2 GB bez terminu ważności
      },
      { amount: 5 },
    ],
  },
  {
    date: "2026-06-05",
    number: "938",
    // amount: 11.08, // ważne do 14 maja 2027
    // amount: 16.08, // ważne do 14 czerwca 2027
    amount: 1.08, // ważne do 14 czerwca 2027
    net: 1.09 * GB,
    roaming: 0 * GB,
    // min: "66:48",
    min: 166,
    sms: 101,
    operations: [
      {
        amount: -15,
        min: 100, // 100 min do innych sieci i na numery stacjonarne
      },
      { amount: 5 },
    ],
  },
  {
    date: "2026-06-05",
    number: "379",
    // amount: 1.37, // ważne do 24 maja 2027
    amount: 26.37, // ważne do 24 czerwca 2027
    net: 2.2 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
    operations: [{ amount: 25 }],
  },
  {
    date: "2026-06-05",
    number: "818",
    // amount: 5.97, // ważne do 31 maja 2027
    // amount: 10.97, // ważne do 30 czerwca 2027
    amount: 1.97, // ważne do 30 czerwca 2027
    // net: 873 * MB,
    net: 2.85 * GB,
    // roaming: 1.71 * GB,
    roaming: 4.81 * GB,
    min: 255,
    sms: 141,
    operations: [
      {
        amount: -9,
        net: "2GB", // Pakiet 2 GB bez terminu ważności
      },
      { amount: 5 },
    ],
  },
  {
    date: "2026-06-05",
    number: "828",
    amount: 1.01, // ważne do 31 maja 2027
    // net: 5.23 * GB,
    net: 4.9 * GB,
    // roaming: 12.71 * GB,
    roaming: 9.62 * GB,
    // min: "96:19", //
    min: "94:19", //
    sms: 41,
    operations: [],
  },
  {
    date: "2026-06-05",
    number: "796",
    amount: 70, // konto utraciło ważność / traci ważność dziś / traci ważność za 5 dni
    net: 0 * GB,
    roaming: 0 * GB,
    min: 10,
    sms: 100,
    operations: [],
  },
  {
    date: "2026-06-05",
    number: "102",
    roaming: 10.3 * GB,
    net: 150 * GB,
  },

  {
    date: "2026-06-01",
    number: "183",
    amount: 5.95, // ważne do 18 maja 2027
    net: 881 * MB,
    roaming: 3.09 * GB,
    min: "97:18",
    sms: 55,
    operations: [],
  },
  {
    date: "2026-06-01",
    number: "938",
    amount: 11.08, // ważne do 14 maja 2027
    net: 1.1 * GB,
    roaming: 0 * GB,
    min: "66:48",
    sms: 101,
    operations: [],
  },
  {
    date: "2026-06-01",
    number: "379",
    amount: 1.37, // ważne do 24 maja 2027
    net: 2.98 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
    operations: [],
  },
  {
    date: "2026-06-01",
    number: "818",
    amount: 5.97, // ważne do 31 maja 2027
    net: 882 * MB,
    roaming: 4.81 * GB,
    min: 255,
    sms: 141,
    operations: [],
  },
  {
    date: "2026-06-01",
    number: "828",
    amount: 1.01, // ważne do 31 maja 2027
    net: 5.23 * GB,
    roaming: 12.71 * GB,
    min: "96:41", //
    sms: 42,
    operations: [],
  },
  {
    date: "2026-06-01",
    number: "796",
    amount: 70, // konto utraciło ważność / traci ważność dziś / traci ważność za 5 dni
    net: 0 * GB,
    roaming: 0 * GB,
    min: 10,
    sms: 100,
    operations: [],
  },
  {
    date: "2026-06-01",
    number: "102",
    roaming: 10.3 * GB,
    net: 150 * GB,
  },

  {
    date: "2026-05-30",
    number: "183",
    amount: 5.95, // ważne do 18 maja 2027
    net: 925 * MB,
    roaming: 3.09 * GB,
    min: "97:18",
    sms: 55,
    operations: [],
  },
  {
    date: "2026-05-30",
    number: "938",
    amount: 11.08, // ważne do 14 maja 2027
    net: 1.11 * GB,
    roaming: 0 * GB,
    min: "66:48",
    sms: 101,
    operations: [],
  },
  {
    date: "2026-05-30",
    number: "379",
    amount: 1.37, // ważne do 24 maja 2027
    net: 3.88 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
    operations: [],
  },
  {
    date: "2026-05-30",
    number: "818",
    amount: 5.97, // ważne do 31 maja 2027
    net: 894 * MB,
    roaming: 4.81 * GB,
    min: 255,
    sms: 141,
    operations: [],
  },
  {
    date: "2026-05-30",
    number: "828",
    amount: 1.01, // ważne do 31 maja 2027
    net: 5.25 * GB,
    roaming: 12.71 * GB,
    min: "96:41", //
    sms: 43,
    operations: [],
  },
  {
    date: "2026-05-30",
    number: "796",
    amount: 70, // konto utraciło ważność / traci ważność dziś / traci ważność za 5 dni
    net: 0 * GB,
    roaming: 0 * GB,
    min: 10,
    sms: 100,
    operations: [],
  },
  {
    date: "2026-05-30",
    number: "102",
    roaming: 10.3 * GB,
    net: 150 * GB,
  },

  {
    date: "2026-05-26",
    number: "828",
    // amount: 1.01, // ważne do 31 maja 2027
    // amount: 11.01, // ważne do 31 maja 2027
    amount: 1.01, // ważne do 31 maja 2027
    // net: 1.92 * GB,
    net: 5.92 * GB,
    roaming: 9.28 * GB,
    min: "97:18", //
    sms: 48,
    operations: [
      {
        amount: -10,
        net: "4GB", // Pakiet 4 GB na 30 dni
      },
      { amount: 10 },
    ],
  },

  {
    date: "2026-05-25",
    number: "183",
    amount: 5.95, // ważne do 18 maja 2027
    net: 1.11 * GB,
    roaming: 3.09 * GB,
    min: "98:40",
    sms: 57,
    operations: [],
  },
  {
    date: "2026-05-25",
    number: "938",
    amount: 11.08, // ważne do 14 maja 2027
    net: 1.12 * GB,
    roaming: 0 * GB,
    min: "68:18",
    sms: 105,
    operations: [],
  },
  {
    date: "2026-05-25",
    number: "379",
    amount: 1.37, // ważne do 24 maja 2027
    net: 5.2 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
    operations: [],
  },
  {
    date: "2026-05-25",
    number: "818",
    amount: 5.97, // ważne do 31 maja 2027
    net: 998 * MB,
    roaming: 4.81 * GB,
    min: 255,
    sms: 141,
    operations: [],
  },
  {
    date: "2026-05-25",
    number: "828",
    amount: 1.01, // ważne do 31 maja 2027
    net: 1.94 * GB,
    roaming: 9.28 * GB,
    min: "97:18", //
    sms: 48,
    operations: [],
  },
  {
    date: "2026-05-25",
    number: "796",
    amount: 70, // konto utraciło ważność / traci ważność dziś / traci ważność za 5 dni
    net: 0 * GB,
    roaming: 0 * GB,
    min: 10,
    sms: 100,
    operations: [],
  },
  {
    date: "2026-05-25",
    number: "102",
    roaming: 10.3 * GB,
    net: 150 * GB,
  },

  {
    date: "2026-05-20",
    number: "183",
    amount: 5.95, // ważne do 18 maja 2027
    net: 1.31 * GB,
    roaming: 3.09 * GB,
    min: "98:40",
    sms: 57,
    operations: [],
  },
  {
    date: "2026-05-20",
    number: "938",
    amount: 11.08, // ważne do 14 maja 2027
    net: 1.15 * GB,
    roaming: 0 * GB,
    min: "69:01",
    sms: 105,
    operations: [],
  },
  {
    date: "2026-05-20",
    number: "379",
    amount: 1.37, // ważne do 24 maja 2027
    net: 6.53 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
    operations: [],
  },
  {
    date: "2026-05-20",
    number: "818",
    amount: 5.97, // ważne do 31 maja 2027
    net: 1.01 * GB,
    roaming: 4.81 * GB,
    min: 255,
    sms: 141,
    operations: [],
  },
  {
    date: "2026-05-20",
    number: "828",
    // amount: 0.01, // ważne do 31 maja 2027
    // amount: 10.01, // ważne do 31 maja 2027
    amount: 1.01, // ważne do 31 maja 2027
    // net: 227 * MB,
    net: 2.22 * GB,
    // roaming: 6.18 * GB,
    roaming: 9.28 * GB,
    min: "98:06", //
    sms: 57,
    operations: [
      {
        amount: -9,
        net: "2GB", // Pakiet 2 GB bez terminu ważności
      },
      { amount: 10 },
    ],
  },
  {
    date: "2026-05-20",
    number: "796",
    amount: 70, // konto utraciło ważność / traci ważność dziś / traci ważność za 5 dni
    net: 0 * GB,
    roaming: 0 * GB,
    min: 10,
    sms: 100,
    operations: [],
  },
  {
    date: "2026-05-20",
    number: "102",
    roaming: 10.3 * GB,
    net: 150 * GB,
  },

  {
    date: "2026-05-15",
    number: "183",
    amount: 5.95, // ważne do 18 maja 2027
    net: 1.58 * GB,
    roaming: 3.09 * GB,
    min: "98:40",
    sms: 57,
    operations: [],
  },
  {
    date: "2026-05-15",
    number: "938",
    amount: 11.08, // ważne do 14 maja 2027
    net: 1.17 * GB,
    roaming: 0 * GB,
    min: "69:01",
    sms: 107,
    operations: [],
  },
  {
    date: "2026-05-15",
    number: "379",
    amount: 1.37, // ważne do 24 maja 2027
    net: 7.74 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
    operations: [],
  },
  {
    date: "2026-05-15",
    number: "818",
    amount: 5.97, // ważne do 31 maja 2027
    net: 1.04 * GB,
    roaming: 4.81 * GB,
    min: 255,
    sms: 141,
    operations: [],
  },
  {
    date: "2026-05-15",
    number: "828",
    amount: 0.01, // ważne do 31 maja 2027
    net: 345 * MB,
    roaming: 6.18 * GB,
    min: "98:13", //
    sms: 58,
    operations: [],
  },
  {
    date: "2026-05-15",
    number: "796",
    amount: 70, // konto utraciło ważność / traci ważność dziś / traci ważność za 5 dni
    net: 0 * GB,
    roaming: 0 * GB,
    min: 10,
    sms: 100,
    operations: [],
  },
  {
    date: "2026-05-15",
    number: "102",
    roaming: 10.3 * GB,
    net: 150 * GB,
  },

  {
    date: "2026-05-10",
    number: "183",
    amount: 5.95, // ważne do 18 maja 2027
    net: 1.72 * GB,
    roaming: 3.09 * GB,
    min: "99:18",
    sms: 58,
    operations: [],
  },
  {
    date: "2026-05-10",
    number: "938",
    amount: 11.08, // ważne do 14 maja 2027
    net: 1.2 * GB,
    roaming: 0 * GB,
    min: 149,
    sms: 109,
    operations: [],
  },
  {
    date: "2026-05-10",
    number: "379",
    // amount: 26.37, // ważne do 24 maja 2027
    amount: 1.37, // ważne do 24 maja 2027
    net: 10.87 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
    operations: [],
  },
  {
    date: "2026-05-10",
    number: "818",
    amount: 5.97, // ważne do 31 maja 2027
    net: 1.19 * GB,
    roaming: 4.81 * GB,
    min: 255,
    sms: 141,
    operations: [],
  },
  {
    date: "2026-05-10",
    number: "828",
    amount: 0.01, // ważne do 31 maja 2027
    net: 506 * MB,
    roaming: 6.18 * GB,
    min: "98:26", //
    sms: 61,
    operations: [],
  },
  {
    date: "2026-05-10",
    number: "796",
    // amount: 65, // konto utraciło ważność / traci ważność dziś / traci ważność za 5 dni
    amount: 70, // traci ważność dziś
    net: 0 * GB,
    roaming: 0 * GB,
    min: 10,
    sms: 100,
    operations: [],
  },
  {
    date: "2026-05-10",
    number: "102",
    roaming: 10.3 * GB,
    net: 150 * GB,
  },

  {
    date: "2026-05-05",
    number: "183",
    // amount: 0.95, // ważne do 18 maja 2027
    amount: 5.95, // ważne do 18 maja 2027
    net: 1.84 * GB,
    roaming: 6.18 * GB,
    min: 101,
    sms: 61,
    operations: [{ amount: 5 }],
  },
  {
    date: "2026-05-05",
    number: "938",
    // amount: 6.08, // ważne do 14 kwietnia 2027
    amount: 11.08, // ważne do 6 maja 2027
    net: 1.22 * GB,
    roaming: 0 * GB,
    min: 149,
    sms: 109,
    operations: [{ amount: 5 }],
  },
  {
    date: "2026-05-05",
    number: "379",
    // amount: 1.37, // ważne do 24 kwietnia 2027
    amount: 26.37, // ważne do 24 maja 2027
    net: 3.35 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
    operations: [{ amount: 25 }],
  },
  {
    date: "2026-05-05",
    number: "818",
    // amount: 0.97, // ważne do 30 kwietnia 2027
    amount: 5.97, // ważne do 31 maja 2027
    net: 1.21 * GB,
    roaming: 6.53 * GB,
    min: 255,
    sms: 141,
    operations: [{ amount: 5 }],
  },
  {
    date: "2026-05-05",
    number: "828",
    // amount: 0.01, // ważne do 30 kwietnia 2027
    // amount: 15.01, // ważne do 31 maja 2027
    amount: 0.01, // ważne do 31 maja 2027
    // net: 677 * MB,
    net: 675 * MB,
    roaming: 6.18 * GB,
    min: 100, //
    sms: 63,
    operations: [
      {
        amount: -15,
        min: 100, // 100 min do innych sieci i na numery stacjonarne
      },
      { amount: 15 },
    ],
  },
  {
    date: "2026-05-05",
    number: "796",
    // amount: 65, // konto utraciło ważność / traci ważność dziś / traci ważność za 5 dni
    amount: 70, // traci ważność za 5 dni
    net: 0 * GB,
    roaming: 0 * GB,
    min: 10,
    sms: 100,
    operations: [{ amount: 5 }],
  },
  {
    date: "2026-05-05",
    number: "102",
    roaming: 10.3 * GB,
    net: 150 * GB,
  },

  {
    date: "2026-05-01",
    number: "183",
    amount: 0.95, // ważne do 18 maja 2027
    net: 2.04 * GB,
    roaming: 6.18 * GB,
    min: 103,
    sms: 65,
    operations: [],
  },
  {
    date: "2026-05-01",
    number: "938",
    amount: 6.08, // ważne do 14 kwietnia 2027
    net: 1.25 * GB,
    roaming: 0 * GB,
    min: 149,
    sms: 109,
    operations: [],
  },
  {
    date: "2026-05-01",
    number: "379",
    amount: 1.37, // ważne do 24 kwietnia 2027
    net: 4.98 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
    operations: [], //
  },
  {
    date: "2026-05-01",
    number: "818",
    amount: 0.97, // ważne do 30 kwietnia 2027
    net: 1.21 * GB,
    roaming: 6.53 * GB,
    min: 255,
    sms: 141,
    operations: [],
  },
  {
    date: "2026-05-01",
    number: "828",
    amount: 0.01, // ważne do 30 kwietnia 2027
    net: 884 * MB,
    roaming: 6.18 * GB,
    min: "00:00",
    sms: 65,
    operations: [],
  },
  {
    date: "2026-05-01",
    number: "796",
    // amount: 60, // konto utraciło ważność / traci ważność dziś / traci ważność za 5 dni
    amount: 65, // konto utraciło ważność
    net: 0 * GB,
    roaming: 0 * GB,
    min: 10,
    sms: 100,
    operations: [],
  },
  {
    date: "2026-05-01",
    number: "102",
    roaming: 10.3 * GB,
    net: 150 * GB,
  },

  {
    date: "2026-04-30",
    number: "183",
    amount: 0.95, // ważne do 18 maja 2027
    net: 2.11 * GB,
    roaming: 6.18 * GB,
    min: 103, //
    sms: 66,
    operations: [], //
  },
  {
    date: "2026-04-30",
    number: "938",
    amount: 6.08, // ważne do 14 kwietnia 2027
    net: 1.25 * GB,
    roaming: 0 * GB,
    min: 149,
    sms: 109,
    operations: [], //
  },
  {
    date: "2026-04-30",
    number: "379",
    amount: 1.37, // ważne do 24 kwietnia 2027
    net: 5.01 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
    operations: [], //
  },
  {
    date: "2026-04-30",
    number: "818",
    amount: 0.97, // ważne do 30 kwietnia 2027
    net: 1.21 * GB,
    roaming: 6.53 * GB,
    min: 255,
    sms: 141,
    operations: [], //
  },
  {
    date: "2026-04-30",
    number: "828",
    amount: 0.01, // ważne do 30 kwietnia 2027
    net: 945 * MB,
    roaming: 6.18 * GB,
    min: "00:00",
    sms: 66,
    operations: [], //
  },
  {
    date: "2026-04-30",
    number: "796",
    // amount: 60, // konto utraciło ważność / traci ważność dziś / traci ważność za 5 dni
    amount: 65, // konto utraciło ważność
    net: 0 * GB,
    roaming: 0 * GB,
    min: 10,
    sms: 100,
    operations: [], //
  },
  {
    date: "2026-04-30",
    number: "102",
    roaming: 10.3 * GB,
    net: 148.56 * GB,
  },

  {
    date: "2026-04-25",
    number: "183",
    amount: 0.95, // ważne do 18 maja 2027
    net: 2.22 * GB,
    roaming: 6.18 * GB,
    min: 103, //
    sms: 69,
    operations: [], //
  },
  {
    date: "2026-04-25",
    number: "938",
    amount: 6.08, // ważne do 14 kwietnia 2027
    net: 1.28 * GB,
    roaming: 0 * GB,
    min: 150,
    sms: 109,
    operations: [], //
  },
  {
    date: "2026-04-25",
    number: "379",
    amount: 1.37, // ważne do 24 kwietnia 2027
    net: 6.11 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
    operations: [], //
  },
  {
    date: "2026-04-25",
    number: "818",
    amount: 0.97, // ważne do 30 kwietnia 2027
    net: 1.27 * GB,
    roaming: 6.53 * GB,
    min: 255,
    sms: 141,
    operations: [], //
  },
  {
    date: "2026-04-25",
    number: "828",
    amount: 0.01, // ważne do 30 kwietnia 2027
    net: 1.18 * GB,
    roaming: 6.18 * GB,
    min: "00:00",
    sms: 71,
    operations: [], //
  },
  {
    date: "2026-04-25",
    number: "796",
    // amount: 60, // konto utraciło ważność / traci ważność dziś / traci ważność za 5 dni
    amount: 65, // konto utraciło ważność
    net: 0 * GB,
    roaming: 0 * GB,
    min: 10,
    sms: 100,
    operations: [], //
  },
  {
    date: "2026-04-25",
    number: "102",
    roaming: 10.3 * GB,
    net: 148.56 * GB,
  },

  {
    date: "2026-04-20",
    number: "183",
    // amount: 4.95, // ważne do 18 kwietnia 2027
    // amount: 9.95, // ważne do 18 maja 2027
    amount: 0.95, // ważne do 18 maja 2027
    // net: 434 * MB,
    net: 2.42 * GB,
    roaming: 6.18 * GB,
    min: 107, //
    sms: 69,
    operations: [
      {
        amount: -9,
        net: "2GB", // Pakiet 2 GB bez terminu ważności
      },
      { amount: 5 },
    ], //
  },
  {
    date: "2026-04-20",
    number: "938",
    amount: 6.08, // ważne do 14 kwietnia 2027
    net: 1.3 * GB,
    roaming: 0 * GB,
    min: 150,
    sms: 109,
    operations: [], //
  },
  {
    date: "2026-04-20",
    number: "379",
    amount: 1.37, // ważne do 24 kwietnia 2027
    net: 7.58 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
    operations: [], //
  },
  {
    date: "2026-04-20",
    number: "818",
    amount: 0.97, // ważne do 30 kwietnia 2027
    net: 1.37 * GB,
    roaming: 6.53 * GB,
    min: 255,
    sms: 141,
    operations: [], //
  },
  {
    date: "2026-04-20",
    number: "828",
    amount: 0.01, // ważne do 30 kwietnia 2027
    net: 1.55 * GB,
    roaming: 6.18 * GB,
    min: "00:00",
    sms: 75,
    operations: [], //
  },
  {
    date: "2026-04-20",
    number: "796",
    // amount: 60, // konto utraciło ważność / traci ważność dziś / traci ważność za 5 dni
    amount: 65, // konto utraciło ważność
    net: 0 * GB,
    roaming: 0 * GB,
    min: 10,
    sms: 100,
    operations: [], //
  },
  {
    date: "2026-04-20",
    number: "102",
    roaming: 10.3 * GB,
    net: 148.56 * GB,
  },

  {
    date: "2026-04-15",
    number: "183",
    amount: 4.95, // ważne do 18 kwietnia 2027
    net: 657 * MB,
    roaming: 3.09 * GB,
    min: 114, //
    sms: 69,
    operations: [], //
  },
  {
    date: "2026-04-15",
    number: "938",
    amount: 6.08, // ważne do 14 kwietnia 2027
    net: 1.32 * GB,
    roaming: 0 * GB,
    min: 150,
    sms: 109,
    operations: [], //
  },
  {
    date: "2026-04-15",
    number: "379",
    amount: 1.37, // ważne do 24 kwietnia 2027
    net: 9.65 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
    operations: [], //
  },
  {
    date: "2026-04-15",
    number: "818",
    amount: 0.97, // ważne do 30 kwietnia 2027
    net: 1.47 * GB,
    roaming: 8.25 * GB,
    min: 255,
    sms: 141,
    operations: [], //
  },
  {
    date: "2026-04-15",
    number: "828",
    amount: 0.01, // ważne do 30 kwietnia 2027
    net: 1.89 * GB,
    roaming: 6.18 * GB,
    min: "00:00",
    sms: 86,
    operations: [], //
  },
  {
    date: "2026-04-15",
    number: "796",
    // amount: 60, // konto utraciło ważność / traci ważność dziś / traci ważność za 5 dni
    amount: 65, // konto utraciło ważność
    net: 0 * GB,
    roaming: 0 * GB,
    min: 10,
    sms: 100,
    operations: [], //
  },
  {
    date: "2026-04-15",
    number: "102",
    roaming: 10.3 * GB,
    net: 149.6 * GB,
  },

  {
    date: "2026-04-10",
    number: "183",
    amount: 4.95, // ważne do 18 kwietnia 2027
    net: 871 * MB,
    roaming: 3.09 * GB,
    min: 121, //
    sms: 72,
    operations: [], //
  },
  {
    date: "2026-04-10",
    number: "938",
    amount: 6.08, // ważne do 14 kwietnia 2027
    net: 1.33 * GB,
    roaming: 0 * GB,
    min: 150,
    sms: 119,
    operations: [], //
  },
  {
    date: "2026-04-10",
    number: "379",
    amount: 2.61, // ważne do 24 kwietnia 2027
    net: 10.9 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
    operations: [], //
  },
  {
    date: "2026-04-10",
    number: "818",
    amount: 0.97, // ważne do 30 kwietnia 2027
    net: 1.52 * GB,
    roaming: 11.34 * GB,
    min: 256,
    sms: 141,
    operations: [], //
  },
  {
    date: "2026-04-10",
    number: "828",
    amount: 0.69, // ważne do 30 kwietnia 2027
    net: 2.34 * GB,
    roaming: 9.28 * GB,
    min: "26:01",
    sms: 88,
    operations: [], //
  },
  {
    date: "2026-04-10",
    number: "796",
    // amount: 60, // konto utraciło ważność / traci ważność dziś / traci ważność za 5 dni
    amount: 65, // traci ważność dziś
    net: 0 * GB,
    roaming: 0 * GB,
    min: 10,
    sms: 100,
    operations: [], //
  },
  {
    date: "2026-04-10",
    number: "102",
    roaming: 10.3 * GB,
    net: 149.6 * GB,
  },

  {
    date: "2026-04-05",
    number: "183",
    // amount: 9.95, // ważne do 18 marca 2027
    // amount: 19.95, // ważne do 18 kwietnia 2027
    amount: 4.95, // ważne do 18 kwietnia 2027
    net: 1.06 * GB,
    roaming: 3.09 * GB,
    // min: "21:57",
    min: 121,
    sms: 72,
    operations: [
      {
        amount: -15,
        min: 100, // 100 min do innych sieci i na numery stacjonarne
      },
      { amount: 10 },
    ],
  },
  {
    date: "2026-04-05",
    number: "938",
    // amount: 1.08, // ważne do 14 marca 2027
    amount: 6.08, // ważne do 6 kwietnia 2027
    net: 1.34 * GB,
    roaming: 1.71 * GB,
    min: 150,
    sms: 119,
    operations: [{ amount: 5 }],
  },
  {
    date: "2026-04-05",
    number: "379",
    // amount: 2.61, // ważne do 24 marca 2027
    amount: 27.61, // ważne do 24 kwietnia 2027
    net: 5.78 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
    operations: [{ amount: 25 }],
  },
  {
    date: "2026-04-05",
    number: "818",
    // amount: 0.97, // ważne do 31 marca 2027
    // amount: 5.97, // ważne do 6 kwietnia 2027
    amount: 0.97, // ważne do 30 kwietnia 2027
    net: 1.57 * GB,
    roaming: 9.62 * GB,
    min: 256,
    sms: 141,
    operations: [
      {
        amount: -5,
        net: "1GB", // Pakiet 1 GB bez terminu ważności
      },
      { amount: 5 },
    ],
  },
  {
    date: "2026-04-05",
    number: "828",
    // amount: 4.69, // ważne do 6 marca 2027
    // amount: 9.69, // ważne do 6 kwietnia 2027
    amount: 0.69, // ważne do 30 kwietnia 2027
    // net: 600 * MB,
    net: 2.6 * GB,
    roaming: 6.18 * GB,
    min: "26:01",
    sms: 93,
    operations: [
      {
        amount: -9,
        net: "2GB", // Pakiet 2 GB bez terminu ważności
      },
      { amount: 5 },
    ],
  },
  {
    date: "2026-04-05",
    number: "796",
    // amount: 60, // konto utraciło ważność / traci ważność dziś / traci ważność za 5 dni
    amount: 65, // traci ważność za 5 dni
    net: 0 * GB,
    roaming: 0 * GB,
    min: 10,
    sms: 100,
    operations: [{ amount: 5 }],
  },
  {
    date: "2026-04-05",
    number: "102",
    roaming: 10.3 * GB,
    net: 150 * GB,
  },

  {
    date: "2026-04-01",
    number: "183",
    amount: 9.95, // ważne do 18 marca 2027
    net: 1.23 * GB,
    roaming: 3.09 * GB,
    min: "23:40",
    sms: 72,
  },
  {
    date: "2026-04-01",
    number: "938",
    amount: 1.08, // ważne do 14 marca 2027
    net: 1.36 * GB,
    roaming: 1.71 * GB,
    min: 162,
    sms: 137,
  },
  {
    date: "2026-04-01",
    number: "379",
    amount: 2.61, // ważne do 24 marca 2027
    net: 6.75 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
  },
  {
    date: "2026-04-01",
    number: "818",
    amount: 0.97, // ważne do 31 marca 2027
    net: 611 * MB,
    roaming: 9.62 * GB,
    min: 256,
    sms: 141,
  },
  {
    date: "2026-04-01",
    number: "828",
    amount: 4.69, // ważne do 6 marca 2027
    net: 737 * MB,
    roaming: 6.18 * GB,
    min: "30:39",
    sms: 93,
  },
  {
    date: "2026-04-01",
    number: "796",
    amount: 60, // konto utraciło ważność / traci ważność dziś / traci ważność za 5 dni
    net: 0 * GB,
    roaming: 0 * GB,
    min: 10,
    sms: 100,
  },
  {
    date: "2026-04-01",
    number: "102",
    roaming: 10.3 * GB,
    net: 150 * GB,
  },

  {
    date: "2026-03-30",
    number: "183",
    amount: 9.95, // ważne do 18 marca 2027
    net: 1.27 * GB,
    roaming: 3.09 * GB,
    min: "23:40",
    sms: 72,
  },
  {
    date: "2026-03-30",
    number: "938",
    amount: 1.08, // ważne do 14 marca 2027
    net: 1.37 * GB,
    roaming: 1.71 * GB,
    min: 162, //
    sms: 137,
  },
  {
    date: "2026-03-30",
    number: "379",
    amount: 2.61, // ważne do 24 marca 2027
    net: 7.3 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
  },
  {
    date: "2026-03-30",
    number: "818",
    amount: 0.97, // ważne do 31 marca 2027
    net: 697 * MB, //
    roaming: 9.62 * GB,
    min: 256,
    sms: 141,
  },
  {
    date: "2026-03-30",
    number: "828",
    amount: 4.69, // ważne do 6 marca 2027
    net: 1.03 * GB, //
    roaming: 6.18 * GB,
    min: "35:02",
    sms: 93,
  },
  {
    date: "2026-03-30",
    number: "796",
    amount: 60, // konto utraciło ważność / traci ważność dziś / traci ważność za 5 dni
    net: 0 * GB,
    roaming: 0 * GB,
    min: 10,
    sms: 100,
  },
  {
    date: "2026-03-30",
    number: "102",
    roaming: 10.3 * GB,
    net: 150 * GB,
  },

  {
    date: "2026-03-25",
    number: "183",
    amount: 9.95, // ważne do 18 marca 2027
    net: 1.32 * GB,
    roaming: 3.09 * GB,
    min: "25:17",
    sms: 73,
  },
  {
    date: "2026-03-25",
    number: "938",
    amount: 1.08, // ważne do 14 marca 2027
    net: 1.4 * GB,
    roaming: 1.71 * GB,
    min: 162, //
    sms: 137,
  },
  {
    date: "2026-03-25",
    number: "379",
    amount: 2.61, // ważne do 24 marca 2027
    net: 7.92 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
  },
  {
    date: "2026-03-25",
    number: "818",
    amount: 0.97, // ważne do 31 marca 2027
    net: 747 * MB, //
    roaming: 9.62 * GB,
    min: 256,
    sms: 141,
  },
  {
    date: "2026-03-25",
    number: "828",
    amount: 4.69, // ważne do 6 marca 2027
    net: 1.28 * GB, //
    roaming: 6.18 * GB,
    min: "36:47",
    sms: 94,
  },
  {
    date: "2026-03-25",
    number: "796",
    amount: 60, // konto utraciło ważność / traci ważność dziś / traci ważność za 5 dni
    net: 0 * GB,
    roaming: 0 * GB,
    min: 10,
    sms: 100,
  },
  {
    date: "2026-03-25",
    number: "102",
    roaming: 10.3 * GB,
    net: 150 * GB,
  },

  {
    date: "2026-03-16",
    number: "183",
    amount: 9.95, // ważne do 18 marca 2027
    net: 2.01 * GB,
    roaming: 3.09 * GB,
    min: "27:36",
    sms: 75,
  },
  {
    date: "2026-03-16",
    number: "938",
    amount: 1.08, // ważne do 14 marca 2027
    net: 1.43 * GB,
    roaming: 1.71 * GB,
    min: 162, //
    sms: 137,
  },
  {
    date: "2026-03-16",
    number: "379",
    amount: 2.61, // ważne do 24 marca 2027
    net: 10.16 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
  },
  {
    date: "2026-03-16",
    number: "818",
    amount: 0.97, // ważne do 31 marca 2027
    net: 1.45 * GB, //
    roaming: 9.62 * GB,
    min: 256,
    sms: 141,
  },
  {
    date: "2026-03-16",
    number: "828",
    amount: 4.69, // ważne do 6 marca 2027
    net: 1.94 * GB, //
    roaming: 6.18 * GB,
    min: "42:05",
    sms: 100,
  },
  {
    date: "2026-03-16",
    number: "796",
    amount: 60, // konto utraciło ważność / traci ważność dziś / traci ważność za 5 dni
    net: 0 * GB,
    roaming: 0 * GB,
    min: 10,
    sms: 100,
  },
  {
    date: "2026-03-16",
    number: "102",
    roaming: 10.3 * GB,
    net: 150 * GB,
  },

  {
    date: "2026-03-10",
    number: "183",
    amount: 9.95, // ważne do 18 marca 2027
    net: 2.01 * GB,
    roaming: 3.09 * GB,
    min: "27:36",
    sms: 75,
  },
  {
    date: "2026-03-10",
    number: "938",
    amount: 1.08, // ważne do 14 marca 2027
    net: 1.44 * GB,
    roaming: 1.71 * GB,
    min: 162, //
    sms: 137,
  },
  {
    date: "2026-03-10",
    number: "379",
    // amount: 27.61, // ważne do 6 marca 2027
    amount: 2.61, // ważne do 24 marca 2027
    net: 10.67 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
  },
  {
    date: "2026-03-10",
    number: "818",
    amount: 0.97, // ważne do 31 marca 2027
    net: 1.68 * GB, //
    roaming: 9.62 * GB,
    min: 256,
    sms: 141,
  },
  {
    date: "2026-03-10",
    number: "828",
    amount: 4.69, // ważne do 6 marca 2027
    net: 2.18 * GB, //
    roaming: 6.18 * GB,
    min: "44:09",
    sms: 105,
  },
  {
    date: "2026-03-10",
    number: "796",
    amount: 60, // traci ważność dziś / traci ważność za 5 dni
    net: 0 * GB,
    roaming: 0 * GB,
    min: 10,
    sms: 100,
    operations: [{ amount: 5 }],
  },
  {
    date: "2026-03-10",
    number: "102",
    roaming: 10.3 * GB,
    net: 150 * GB,
  },

  {
    date: "2026-03-05",
    number: "183",
    // amount: 4.95,
    amount: 9.95, // ważne do 18 marca 2027
    net: 2.14 * GB,
    roaming: 6.18 * GB,
    min: "38:49",
    sms: 79,
    operations: [{ amount: 5 }],
  },
  {
    date: "2026-03-05",
    number: "938",
    // amount: 11.08,
    // amount: 16.08, // ważne do 6 marca 2027
    amount: 1.08, // ważne do 14 marca 2027
    net: 1.47 * GB,
    roaming: 1.71 * GB,
    // min: "62:16",
    min: 162, //
    sms: 141,
    operations: [
      {
        amount: -15,
        min: 100, // 100 min do innych sieci i na numery stacjonarne
      },
      { amount: 5 },
    ],
  },
  {
    date: "2026-03-05",
    number: "379",
    // amount: 2.61,
    amount: 27.61, // ważne do 6 marca 2027
    net: 4.24 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
    operations: [{ amount: 25 }],
  },
  {
    date: "2026-03-05",
    number: "818",
    amount: 0.97, // ważne do 31 marca 2027
    net: 1.88 * GB, //
    roaming: 12.72 * GB,
    min: 256,
    sms: 141,
  },
  {
    date: "2026-03-05",
    number: "828",
    // amount: 3.69,
    // amount: 13.69, // ważne do 6 marca 2027
    amount: 4.69, // ważne do 6 marca 2027
    // net: 400 * MB,
    net: 2.39 * GB, //
    roaming: 9.28 * GB,
    min: "46:36",
    sms: 108,
    operations: [
      {
        amount: -9,
        net: "2GB", // Pakiet 2 GB bez terminu ważności
      },
      { amount: 10 },
    ],
  },
  {
    date: "2026-03-05",
    number: "796",
    // amount: 55, // konto utraciło ważność / traci ważność dziś
    amount: 60, // traci ważność za 5 dni
    net: 0 * GB,
    roaming: 0 * GB,
    min: 10,
    sms: 100,
    operations: [{ amount: 5 }],
  },
  {
    date: "2026-03-05",
    number: "102",
    roaming: 10.3 * GB,
    net: 150 * GB,
  },

  {
    date: "2026-03-03",
    number: "818",
    // amount: 0,
    // amount: 5, // ważne do 31 marca 2027
    // amount: 4.99, // ważne do 31 marca 2027
    // amount: 9.98, // ważne do 31 marca 2027
    amount: 0.97, // ważne do 31 marca 2027
    // net: 0 * MB,
    net: 2 * GB, //
    roaming: 9.62 * GB,
    min: 256,
    sms: 141,
    operations: [
      {
        amount: -9,
        net: "2GB", // Pakiet 2 GB bez terminu ważności
      },
      { amount: 5 },
      { amount: 5 },
    ],
  },
  {
    date: "2026-03-01",
    number: "183",
    amount: 4.95,
    net: 2.2 * GB,
    roaming: 6.18 * GB,
    min: "42:29",
    sms: 80,
  },
  {
    date: "2026-03-01",
    number: "938",
    amount: 11.08,
    net: 1.48 * GB,
    roaming: 1.71 * GB,
    min: "62:16",
    sms: 143,
  },
  {
    date: "2026-03-01",
    number: "379",
    amount: 2.61,
    net: 5.33 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
  },
  {
    date: "2026-03-01",
    number: "818",
    amount: 0,
    net: 859 * MB,
    roaming: 9.62 * GB,
    min: 256,
    sms: 141,
  },
  {
    date: "2026-03-01",
    number: "828",
    amount: 3.69,
    net: 769 * MB,
    roaming: 6.18 * GB,
    min: "61:07",
    sms: 109,
  },
  {
    date: "2026-03-01",
    number: "796",
    amount: 55, // konto utraciło ważność / traci ważność dziś
    net: 0 * GB,
    roaming: 0 * GB,
    min: 10,
    sms: 100,
  },
  {
    date: "2026-03-01",
    number: "102",
    roaming: 10.3 * GB,
    net: 150 * GB,
  },

  {
    date: "2026-02-25",
    number: "183",
    amount: 4.95, //
    net: 2.28 * GB, //
    roaming: 6.18 * GB,
    min: "42:52",
    sms: 82,
  },
  {
    date: "2026-02-25",
    number: "938",
    amount: 11.08, //
    net: 1.49 * GB,
    roaming: 1.71 * GB,
    min: "62:16",
    sms: 143,
  },
  {
    date: "2026-02-25",
    number: "379",
    amount: 2.61, //
    net: 5.43 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
  },
  {
    date: "2026-02-25",
    number: "818",
    amount: 0, //
    net: 1010 * MB, //
    roaming: 9.62 * GB,
    min: 256,
    sms: 141,
  },
  {
    date: "2026-02-25",
    number: "828",
    amount: 3.69, //
    net: 983 * MB,
    roaming: 6.18 * GB,
    min: "61:41",
    sms: 109, //
  },
  {
    date: "2026-02-25",
    number: "796",
    amount: 55, // konto utraciło ważność / traci ważność dziś
    net: 0 * GB,
    roaming: 0 * GB,
    min: 10,
    sms: 100,
  },
  {
    date: "2026-02-25",
    number: "102",
    roaming: 10.3 * GB,
    net: 150 * GB,
  },

  {
    date: "2026-02-20",
    number: "183",
    amount: 4.95, //
    net: 2.39 * GB, //
    roaming: 6.18 * GB,
    min: "45:17",
    sms: 84,
  },
  {
    date: "2026-02-20",
    number: "938",
    amount: 11.08, //
    net: 1.51 * GB,
    roaming: 1.71 * GB,
    min: "78:56",
    sms: 143,
  },
  {
    date: "2026-02-20",
    number: "379",
    amount: 2.61, //
    net: 6.79 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
  },
  {
    date: "2026-02-20",
    number: "818",
    amount: 0, //
    net: 1.26 * GB, //
    roaming: 9.62 * GB,
    min: 256,
    sms: 141,
  },
  {
    date: "2026-02-20",
    number: "828",
    amount: 3.69, //
    net: 1.21 * GB,
    roaming: 6.18 * GB,
    min: "61:41",
    sms: 109, //
  },
  {
    date: "2026-02-20",
    number: "796",
    amount: 55, // konto utraciło ważność / traci ważność dziś
    net: 0 * GB,
    roaming: 0 * GB,
    min: 10,
    sms: 100,
  },
  {
    date: "2026-02-20",
    number: "102",
    roaming: 10.3 * GB,
    net: 150 * GB,
  },

  {
    date: "2026-02-15",
    number: "183",
    amount: 4.95, //
    net: 2.46 * GB, //
    roaming: 6.18 * GB,
    min: "45:17",
    sms: 84,
  },
  {
    date: "2026-02-15",
    number: "938",
    amount: 11.08, //
    net: 1.53 * GB,
    roaming: 1.71 * GB,
    min: "78:56",
    sms: 143,
  },
  {
    date: "2026-02-15",
    number: "379",
    amount: 2.61, //
    net: 8.18 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
  },
  {
    date: "2026-02-15",
    number: "818",
    amount: 0, //
    net: 1.3 * GB, //
    roaming: 9.62 * GB,
    min: 256,
    sms: 141,
  },
  {
    date: "2026-02-15",
    number: "828",
    amount: 3.69, //
    net: 1.48 * GB,
    roaming: 6.18 * GB,
    min: "63:25",
    sms: 109, //
  },
  {
    date: "2026-02-15",
    number: "796",
    amount: 55, // konto utraciło ważność / traci ważność dziś
    net: 0 * GB,
    roaming: 0 * GB,
    min: 10,
    sms: 100,
  },
  {
    date: "2026-02-15",
    number: "102",
    roaming: 10.3 * GB,
    net: 150 * GB,
  },

  {
    date: "2026-02-10",
    number: "183",
    amount: 4.95, //
    net: 2.54 * GB, //
    roaming: 6.18 * GB,
    min: "45:17",
    sms: 84,
  },
  {
    date: "2026-02-10",
    number: "938",
    amount: 11.08, //
    net: 1.57 * GB,
    roaming: 1.71 * GB,
    min: "79:43",
    sms: 143,
  },
  {
    date: "2026-02-10",
    number: "379",
    amount: 2.61, //
    net: 10.51 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
  },
  {
    date: "2026-02-10",
    number: "818",
    amount: 0, //
    net: 1.38 * GB, //
    roaming: 9.62 * GB,
    min: 256,
    sms: 141,
  },
  {
    date: "2026-02-10",
    number: "828",
    amount: 3.69, //
    net: 1.74 * GB,
    roaming: 6.18 * GB,
    min: "65:01",
    sms: 115, //
  },
  {
    date: "2026-02-10",
    number: "796",
    amount: 55, // traci ważność dziś
    net: 0 * GB,
    roaming: 0 * GB,
    min: 10,
    sms: 100,
  },
  {
    date: "2026-02-10",
    number: "102",
    roaming: 10.3 * GB,
    net: 150 * GB,
  },

  {
    date: "2026-02-05",
    number: "183",
    // amount: 3.95,
    // amount: 13.95, //
    amount: 4.95, //
    // net: 1.08 * GB,
    net: 3.09 * GB, //
    // roaming: 3.09 * GB,
    roaming: 6.18 * GB,
    min: "45:17",
    sms: 84,
    operations: [
      {
        amount: -9,
        net: "2GB", // Pakiet 2 GB bez terminu ważności
      },
      { amount: 10 },
    ],
  },
  {
    date: "2026-02-05",
    number: "938",
    // amount: 6.08,
    amount: 11.08, //
    net: 1.65 * GB,
    roaming: 1.71 * GB,
    min: "79:43",
    sms: 146,
    operations: [{ amount: 5 }],
  },
  {
    date: "2026-02-05",
    number: "379",
    // amount: 2.61,
    amount: 27.61, //
    net: 4.47 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
    operations: [{ amount: 25 }],
  },
  {
    date: "2026-02-05",
    number: "818",
    // amount: 0,
    // amount: 5, //
    amount: 0, //
    // net: 604,
    net: 1.58 * GB, //
    // roaming: 7.9 * GB,
    roaming: 9.62 * GB,
    min: 256,
    sms: 141,
    operations: [
      {
        amount: -5,
        net: "1GB", // Pakiet 1 GB bez terminu ważności
      },
      { amount: 5 },
    ],
  },
  {
    date: "2026-02-05",
    number: "828",
    // amount: 3.69,
    // amount: 8.69, //
    amount: 3.69, //
    net: 1.96 * GB,
    roaming: 6.18 * GB,
    min: "65:01",
    // sms: 20,
    sms: 120, //
    operations: [
      {
        amount: -5,
        sms: 100, // 100 SMS-ów do innych sieci
      },
      { amount: 5 },
    ],
  },
  {
    date: "2026-02-05",
    number: "796",
    // amount: 50, // konto utraciło ważność
    amount: 55, // traci ważność za 5 dni
    net: 0 * GB,
    roaming: 0 * GB,
    min: 10,
    sms: 100,
    operations: [{ amount: 5 }],
  },
  {
    date: "2026-02-05",
    number: "102",
    roaming: 10.3 * GB,
    net: 150 * GB,
  },

  {
    date: "2026-02-01",
    number: "183",
    amount: 3.95,
    net: 3.5 * GB,
    roaming: 9.62 * GB,
    min: "47:57",
    sms: 84,
  },
  {
    date: "2026-02-01",
    number: "938",
    amount: 6.08,
    net: 1.66 * GB,
    roaming: 1.71 * GB,
    min: "80:50",
    sms: 146,
  },
  {
    date: "2026-02-01",
    number: "379",
    amount: 2.61,
    net: 5.35 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
  },
  {
    date: "2026-02-01",
    number: "818",
    amount: 0,
    net: 1003,
    roaming: 7.9 * GB,
    min: 256,
    sms: 141,
  },
  {
    date: "2026-02-01",
    number: "828",
    amount: 3.69,
    net: 2.25 * GB,
    roaming: 6.18 * GB,
    min: "67:51",
    sms: 31,
  },
  {
    date: "2026-02-01",
    number: "796",
    amount: 50, // konto utraciło ważność
    net: 0 * GB,
    roaming: 0 * GB,
    min: 10,
    sms: 100,
  },
  {
    date: "2026-02-01",
    number: "102",
    roaming: 10.3 * GB,
    net: 150 * GB,
  },

  {
    date: "2026-01-30",
    number: "183",
    amount: 3.95, //
    net: 3.8 * GB, //
    roaming: 9.24 * GB,
    min: "47:57",
    sms: 84,
  },
  {
    date: "2026-01-30",
    number: "938",
    amount: 6.08,
    net: 1.66 * GB, //
    roaming: 1.71 * GB,
    min: "80:50",
    sms: 146,
  },
  {
    date: "2026-01-30",
    number: "379",
    amount: 2.61, //
    net: 5.78 * GB,
    roaming: 7.8 * GB,
    min: "1:22",
    sms: 130,
  },
  {
    date: "2026-01-30",
    number: "818",
    amount: 0, //
    net: 1009, //
    roaming: 7.88 * GB,
    min: 256,
    sms: 141,
  },
  {
    date: "2026-01-30",
    number: "828",
    amount: 3.69, //
    net: 2.29 * GB, //
    roaming: 6.18 * GB,
    min: "67:51",
    sms: 31,
  },
  {
    date: "2026-01-30",
    number: "796",
    amount: 50, // konto utraciło ważność
    net: 0 * GB,
    roaming: 0 * GB,
    min: 10,
    sms: 100,
  },
  {
    date: "2026-01-30",
    number: "102",
    roaming: 10.3 * GB,
    net: 150.09 * GB,
  },

  {
    date: "2026-01-25",
    number: "183",
    amount: 3.95, //
    net: 4.09 * GB, //
    roaming: 9.24 * GB,
    min: "47:57",
    sms: 86,
  },
  {
    date: "2026-01-25",
    number: "938",
    amount: 6.08,
    net: 1.68 * GB, //
    roaming: 1.71 * GB,
    min: "99:25",
    sms: 146,
  },
  {
    date: "2026-01-25",
    number: "379",
    amount: 2.61, //
    net: 7.29 * GB,
    roaming: 7.8 * GB,
    min: "1:22",
    sms: 130,
  },
  {
    date: "2026-01-25",
    number: "818",
    amount: 0, //
    net: 1011, //
    roaming: 7.89 * GB,
    min: 256,
    sms: 141,
  },
  {
    date: "2026-01-25",
    number: "828",
    amount: 3.69, //
    net: 2.31 * GB, //
    roaming: 8.87 * GB,
    min: "67:51",
    sms: 31,
  },
  {
    date: "2026-01-25",
    number: "796",
    amount: 50, // konto utraciło ważność
    net: 0 * GB,
    roaming: 0 * GB,
    min: 10,
    sms: 100,
  },
  {
    date: "2026-01-25",
    number: "102",
    roaming: 10.3 * GB,
    net: 150.09 * GB,
  },

  {
    date: "2026-01-22",
    number: "183",
    amount: 3.95, //
    net: 4.09 * GB, //
    roaming: 9.3 * GB,
    min: "56:48",
    sms: 86,
  },
  {
    date: "2026-01-22",
    number: "938",
    amount: 6.08,
    net: 1.69 * GB, //
    roaming: 1.71 * GB,
    min: "99:25",
    sms: 146,
  },
  {
    date: "2026-01-22",
    number: "379",
    amount: 2.61, //
    net: 8.26 * GB,
    roaming: 7.84 * GB,
    min: "1:22",
    sms: 130,
  },
  {
    date: "2026-01-22",
    number: "818",
    amount: 0, //
    net: 1020, //
    roaming: 7.89 * GB,
    min: 256,
    sms: 141,
  },
  {
    date: "2026-01-22",
    number: "828",
    amount: 3.69, //
    net: 2.52 * GB, //
    roaming: 8.99 * GB,
    min: "68:51",
    sms: 34,
  },
  {
    date: "2026-01-22",
    number: "796",
    amount: 50, // konto utraciło ważność
    net: 0 * GB,
    roaming: 0 * GB,
    min: 10,
    sms: 100,
  },
  {
    date: "2026-01-22",
    number: "102",
    roaming: 10.3 * GB,
    net: 150.09 * GB,
  },

  {
    date: "2026-01-16",
    number: "183",
    amount: 3.95, //
    net: 4.56 * GB, //
    roaming: 9.62 * GB,
    min: "56:49",
    sms: 92,
  },
  {
    date: "2026-01-16",
    number: "938",
    amount: 6.08,
    net: 1.71 * GB, //
    roaming: 0,
    min: "99:25",
    sms: 146,
  },
  {
    date: "2026-01-16",
    number: "379",
    amount: 2.61, //
    net: 9.56 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
  },
  {
    date: "2026-01-16",
    number: "818",
    // amount: 0, //
    // amount: 5, //
    amount: 0, //
    // net: 23 * MB, //
    net: 1.02 * GB, //
    roaming: 6.18 * GB,
    min: 256,
    sms: 141,
    operations: [
      {
        amount: -5,
        net: "1GB", // Pakiet 1 GB bez terminu ważności
      },
      { amount: 5 },
    ],
  },
  {
    date: "2026-01-16",
    number: "828",
    amount: 3.69, //
    net: 2.83 * GB, //
    roaming: 9.28 * GB,
    min: "84:04",
    sms: 40,
    operations: [
      {
        amount: -9,
        net: "2GB", // Pakiet 2 GB bez terminu ważności
      },
      { amount: 5 },
    ],
  },
  {
    date: "2026-01-16",
    number: "796",
    amount: 50, // konto utraciło ważność
    net: 0 * GB,
    roaming: 0 * GB,
    min: 10,
    sms: 100,
  },
  {
    date: "2026-01-16",
    number: "102",
    roaming: 10.3 * GB,
    net: 150.16 * GB,
  },

  {
    date: "2026-01-10",
    number: "183",
    amount: 3.95, //
    net: 4.83 * GB, //
    roaming: 9.62 * GB,
    min: "57:50",
    sms: 92,
  },
  {
    date: "2026-01-10",
    number: "938",
    amount: 6.08,
    net: 1.76 * GB, //
    roaming: 0,
    min: "99:25",
    sms: 146,
  },
  {
    date: "2026-01-10",
    number: "379",
    // amount: 27.61, //
    amount: 2.61, //
    net: 10.82 * GB,
    roaming: 8.59 * GB,
    min: "1:22",
    sms: 130,
  },
  {
    date: "2026-01-10",
    number: "818",
    // amount: 8.11, //
    // amount: 0.27, //
    // amount: 10.27, //
    amount: 1.27, //
    // net: 0,
    net: 2 * GB, //
    roaming: 6.18 * GB,
    min: 256,
    sms: 141,
    operations: [
      {
        amount: -9,
        net: "2GB", // Pakiet 2 GB bez terminu ważności
      },
      { amount: 10 },
    ],
  },
  {
    date: "2026-01-10",
    number: "828",
    // amount: 7.69, //
    // amount: 12.69, //
    amount: 3.69, //
    // net: 1.1 * GB,
    net: 3.1 * GB, //
    roaming: 6.18 * GB,
    min: "87:18",
    sms: 56,
    operations: [
      {
        amount: -9,
        net: "2GB", // Pakiet 2 GB bez terminu ważności
      },
      { amount: 5 },
    ],
  },
  {
    date: "2026-01-10",
    number: "796",
    amount: 50, // traci ważność dziś
    net: 0 * GB,
    roaming: 0 * GB,
    min: 10,
    sms: 100,
  },
  {
    date: "2026-01-10",
    number: "102",
    net: 150.29 * GB,
    roaming: 10.3 * GB,
  },

  {
    date: "2026-01-05",
    number: "183",
    // amount: 3.95,
    // amount: 13.95, //
    amount: 3.95, //
    // net: 1.09 * GB,
    net: 5.09 * GB, //
    roaming: 6.18 * GB,
    min: "59:38",
    sms: 92,
    operations: [
      {
        amount: -10,
        net: "4GB", // Pakiet 4 GB na 30 dni
      },
      { amount: 10 },
    ],
  },
  {
    date: "2026-01-05",
    number: "938",
    // amount: 11.08,
    amount: 6.08,
    // net: 797,
    net: 1.77 * GB, //
    roaming: 0,
    min: 104,
    sms: 161,
    operations: [
      {
        amount: -5,
        net: "1GB",
      },
    ],
  },
  {
    date: "2026-01-05",
    number: "379",
    // amount: 2.61,
    amount: 27.61, //
    net: 7.32 * GB,
    roaming: 10.31 * GB,
    min: "1:22",
    sms: 130,
    operations: [{ amount: 25 }],
  },
  {
    date: "2026-01-05",
    number: "818",
    // amount: 3.11,
    amount: 8.11, //
    net: 2.45 * GB,
    roaming: 3.09 * GB,
    min: 256,
    sms: 141,
    operations: [{ amount: 5 }],
  },
  {
    date: "2026-01-05",
    number: "828",
    // amount: 2.69,
    amount: 7.69, //
    net: 1.29 * GB,
    roaming: 6.18 * GB,
    min: "87:18",
    sms: 59,
    operations: [{ amount: 5 }],
  },
  {
    date: "2026-01-05",
    number: "796",
    // amount: 45, // konto utraciło ważność
    amount: 50, // traci ważność za 5 dni
    net: 0 * GB,
    roaming: 0 * GB,
    min: 10,
    sms: 100,
    operations: [{ amount: 5 }],
  },
  {
    date: "2026-01-05",
    number: "102",
    net: 150.41 * GB,
    roaming: 10.3 * GB,
  },

  {
    date: "2026-01-01",
    number: "183",
    amount: 3.95,
    net: 1.35 * GB,
    roaming: 6.18 * GB,
    min: "60:51",
    sms: 92,
  },
  {
    date: "2026-01-01",
    number: "938",
    amount: 11.08,
    net: 833,
    roaming: 0,
    min: 107,
    sms: 163,
  },
  {
    date: "2026-01-01",
    number: "379",
    amount: 2.61,
    net: 7.46 * GB,
    roaming: 10.31 * GB,
    min: "1:22",
    sms: 130,
  },
  {
    date: "2026-01-01",
    number: "818",
    amount: 3.11,
    net: 2.49 * GB,
    roaming: 4.81 * GB,
    min: 256,
    sms: 141,
  },
  {
    date: "2026-01-01",
    number: "828",
    amount: 3.48,
    net: 1.37 * GB,
    roaming: 6.18 * GB,
    min: "94:45",
    sms: 62,
  },
  {
    date: "2026-01-01",
    number: "796",
    amount: 45, // konto utraciło ważność
    net: 0 * GB,
    roaming: 0 * GB,
    min: 10,
    sms: 100,
  },
  {
    date: "2026-01-01",
    number: "102",
    net: 150.47 * GB,
    roaming: 10.3 * GB,
  },
];
