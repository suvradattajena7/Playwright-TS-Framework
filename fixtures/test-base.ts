import { test as baseTest, expect, type Page } from '@playwright/test';

type MyTestFixtures = {
  testDataForOrder: {
    username: string;
    password: string;
    productName: string;
  };
};

export const customtest = baseTest.extend<MyTestFixtures>({
  testDataForOrder: {
    username: 'anshika@gmail.com',
    password: 'Iamking@000',
    productName: 'ADIDAS ORIGINAL',
  },
});